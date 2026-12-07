<?php

declare(strict_types=1);

namespace Kami\Cocktail\Services\Auth;

use Kami\Cocktail\Models\User;

/**
 * Decides whether anonymous self-registration is allowed.
 *
 * Household / private deployments keep ALLOW_REGISTRATION=false. A safe
 * bootstrap path remains open only while zero user accounts exist so the
 * first admin can be created from the UI without an artisan command.
 */
final class RegistrationGate
{
    public static function allowsPublicRegistration(): bool
    {
        if (config('bar-assistant.allow_registration') === true) {
            return true;
        }

        return !User::query()->exists();
    }
}
