<?php

namespace App\Services;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Support\Str;
use Throwable;

class JwtService
{
    private const ALG = 'HS256';

    public function issueToken(User $user): string
    {
        $now = time();
        $ttlSeconds = (int) (env('JWT_TTL_SECONDS', 60 * 60 * 24 * 7));

        $payload = [
            'iss' => config('app.url'),
            'sub' => (string) $user->getKey(),
            'iat' => $now,
            'exp' => $now + $ttlSeconds,
        ];

        return JWT::encode($payload, $this->secret(), self::ALG);
    }

    /**
     * @return array<string, mixed>
     */
    public function decode(string $token): array
    {
        $decoded = JWT::decode($token, new Key($this->secret(), self::ALG));

        return json_decode(json_encode($decoded, JSON_THROW_ON_ERROR), true, 512, JSON_THROW_ON_ERROR);
    }

    /**
     * @return array<string, mixed>|null
     */
    public function tryDecode(string $token): ?array
    {
        try {
            return $this->decode($token);
        } catch (Throwable) {
            return null;
        }
    }

    private function secret(): string
    {
        $envSecret = (string) env('JWT_SECRET', '');
        if ($envSecret !== '') {
            return $envSecret;
        }

        $appKey = (string) config('app.key', '');
        if (Str::startsWith($appKey, 'base64:')) {
            $decoded = base64_decode(substr($appKey, 7), true);
            if ($decoded !== false) {
                return $decoded;
            }
        }

        return $appKey;
    }
}


