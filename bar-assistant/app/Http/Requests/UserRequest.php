<?php

declare(strict_types=1);

namespace Kami\Cocktail\Http\Requests;

use Illuminate\Validation\Rules\Enum;
use Illuminate\Foundation\Http\FormRequest;
use Kami\Cocktail\Models\Enums\UserRoleEnum;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     *
     * @return bool
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'role_id' => ['required', 'integer', new Enum(UserRoleEnum::class)],
            'email' => ['required', 'string', 'email', 'max:255'],
            // Required only when provisioning a brand-new account (see MemberController::store).
            'name' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'min:5', 'max:255'],
        ];
    }
}
