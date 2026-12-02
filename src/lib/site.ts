export const site = {
  url: 'https://laravelpasswordless.com',
  name: 'Laravel Passwordless',
  title: 'Laravel Passwordless Authentication With Magic Links & Email Codes',
  description:
    'Add magic link login and one-time email codes to your Laravel app. Find installation guides for Laravel PHP, Rust, and Go.',
  repository: 'https://github.com/torqie/laravel-passwordless',
  rustRepository: 'https://github.com/torqie/laravel-rust-passwordless',
  rustCrate: 'https://crates.io/crates/laravel-rust-passwordless',
  goRepository: 'https://github.com/torqie/laravel-go-passwordless',
  goPackage: 'https://pkg.go.dev/github.com/torqie/laravel-go-passwordless',
  goInstall: 'go get github.com/torqie/laravel-go-passwordless@v0.1.0',
  // vendor/name — used for both the Packagist and GitHub API lookups.
  package: 'torqie/laravel-passwordless',
  testsWorkflow: 'run-tests.yml',
} as const
