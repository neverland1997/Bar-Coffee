<?php

namespace Tests\Feature\Http;

use Tests\TestCase;
use Kami\Cocktail\Models\User;
use Illuminate\Support\Facades\Config;
use Illuminate\Foundation\Testing\RefreshDatabase;

class ServerControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_version_response(): void
    {
        $response = $this->getJson('/api/server/version');

        $response->assertStatus(200);

        $this->assertNotNull($response['data']['type']);
        $this->assertNotNull($response['data']['version']);
        $this->assertArrayHasKey('search_host', $response['data']);
        $this->assertArrayHasKey('search_version', $response['data']);
        $this->assertArrayHasKey('is_registration_enabled', $response['data']);
    }

    public function test_version_reports_registration_closed_when_users_exist(): void
    {
        Config::set('bar-assistant.allow_registration', false);
        User::factory()->create();

        $response = $this->getJson('/api/server/version');

        $response->assertOk();
        $this->assertFalse($response['data']['is_registration_enabled']);
    }

    public function test_version_reports_registration_open_for_bootstrap(): void
    {
        Config::set('bar-assistant.allow_registration', false);

        $response = $this->getJson('/api/server/version');

        $response->assertOk();
        $this->assertTrue($response['data']['is_registration_enabled']);
    }

    public function test_openapi_response(): void
    {
        $response = $this->getJson('/api/server/openapi');

        $response->assertStatus(200);
    }
}
