export const site = {
  url: 'https://laravelpasswordless.com',
  name: 'Laravel Passwordless',
  title: 'Laravel Passwordless Authentication With Magic Links & Email Codes',
  description:
    'Add magic link login and one-time email codes to your Laravel app. Get installation guides for the open-source PHP package and Laravel Rust crate.',
  repository: 'https://github.com/torqie/laravel-passwordless',
  rustCrate: 'https://crates.io/crates/laravel-rust-passwordless',
  // vendor/name — used for both the Packagist and GitHub API lookups.
  package: 'torqie/laravel-passwordless',
  testsWorkflow: 'run-tests.yml',
} as const
