<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\JwtService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\Rules\Password as PasswordRule;

class AuthController extends Controller
{
    public function __construct(private readonly JwtService $jwt)
    {
    }

    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', PasswordRule::defaults()],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'alert_email' => $validated['email'],
            'low_stock_alerts_enabled' => true,
            'password_hash' => Hash::make($validated['password']),
        ]);

        $token = $this->jwt->issueToken($user);

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'alert_email' => $user->alert_email,
                'low_stock_alerts_enabled' => (bool) $user->low_stock_alerts_enabled,
                'sender_email' => $user->sender_email,
            ],
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::query()->where('email', $validated['email'])->first();
        if (! $user || ! Hash::check($validated['password'], $user->password_hash)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        $token = $this->jwt->issueToken($user);

        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'alert_email' => $user->alert_email,
                'low_stock_alerts_enabled' => (bool) $user->low_stock_alerts_enabled,
                'sender_email' => $user->sender_email,
            ],
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        $user = $request->user();
        if (! $user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'alert_email' => $user->alert_email,
            'low_stock_alerts_enabled' => (bool) $user->low_stock_alerts_enabled,
            'sender_email' => $user->sender_email,
        ]);
    }

    public function updateMe(Request $request): JsonResponse
    {
        $user = $request->user();
        if (! $user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:100'],
            'email' => ['sometimes', 'string', 'email', 'max:150', 'unique:users,email,'.$user->id],
            'alert_email' => ['nullable', 'string', 'email', 'max:150'],
            'low_stock_alerts_enabled' => ['sometimes', 'boolean'],
            'sender_email' => ['nullable', 'string', 'email', 'max:150'],
            'mail_password' => ['nullable', 'string', 'max:255'],
            'current_password' => ['sometimes', 'required_with:password', 'string'],
            'password' => ['sometimes', 'required_with:current_password', 'string', 'confirmed', PasswordRule::defaults()],
        ]);

        if (isset($validated['password'])) {
            if (!isset($validated['current_password']) || !Hash::check($validated['current_password'], $user->password_hash)) {
                return response()->json(['message' => 'Current password is incorrect'], 422);
            }
            $validated['password_hash'] = Hash::make($validated['password']);
            unset($validated['password'], $validated['current_password']);
        }

        $user->fill($validated)->save();

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'alert_email' => $user->alert_email,
            'low_stock_alerts_enabled' => (bool) $user->low_stock_alerts_enabled,
            'sender_email' => $user->sender_email,
        ]);
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'string', 'email'],
        ]);

        $user = User::query()->where('email', $validated['email'])->first();
        
        if (!$user) {
            return response()->json([
                'message' => 'If that email address exists, a password reset link has been sent.',
            ]);
        }

        $status = Password::sendResetLink(
            $validated
        );

        $response = [
            'message' => 'If that email address exists, a password reset link has been sent.',
        ];

        if (app()->environment('local') && $status === Password::RESET_LINK_SENT) {
            $token = \Illuminate\Support\Facades\DB::table('password_reset_tokens')
                ->where('email', $validated['email'])
                ->orderByDesc('created_at')
                ->value('token');
            
            if ($token) {
                $frontendUrl = env('FRONTEND_URL', 'http://localhost:5173');
                $resetUrl = $frontendUrl . '/reset-password?token=' . $token . '&email=' . urlencode($validated['email']);
                $response['dev_info'] = [
                    'token' => $token,
                    'reset_url' => $resetUrl,
                    'note' => 'Email is configured to log mode. Use this link to reset your password (development only).',
                ];
            }
        }

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json($response);
        }

        return response()->json([
            'message' => 'Unable to send password reset link. Please check your email address or contact support.',
        ], 400);
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string', 'confirmed', PasswordRule::defaults()],
        ]);

        $status = Password::reset(
            $validated,
            function (User $user, string $password) {
                $user->password_hash = Hash::make($password);
                $user->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json([
                'message' => 'Password has been reset successfully.',
            ]);
        }

        return response()->json([
            'message' => 'Unable to reset password. The token may be invalid or expired.',
        ], 400);
    }

    public function logout(): JsonResponse
    {
        return response()->json(['message' => 'Logged out']);
    }
}


