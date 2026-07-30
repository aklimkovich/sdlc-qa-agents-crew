---
name: automation-coding-standards
description: Framework-agnostic coding standards for test automation code — AAA structure, DRY, SOLID applied to test code, and Page Object Model discipline. Use when implementing or reviewing automated test scripts in any language or framework.
---

## AAA (Arrange-Act-Assert)

Every test has three clearly separated sections, in order, not interleaved:

```
test('rejects checkout with an expired card', async ({ page }) => {
  // Arrange
  await seedCart(page, { item: 'widget', qty: 1 });
  await fillPaymentForm(page, expiredCard);

  // Act
  await page.getByRole('button', { name: 'Place order' }).click();

  // Assert
  await expect(page.getByText('Card expired')).toBeVisible();
});
```

No setup buried mid-test, no assertions mixed into the arrange step.

## DRY (Don't Repeat Yourself)

- Shared setup → fixtures, not copy-pasted across test files
- Repeated data shapes → factories/builders, not inline object literals duplicated everywhere
- Repeated action sequences → Page Object methods or helper functions
- If you're about to paste a block of steps into a third test file, it's a fixture/helper now, not later

## SOLID, applied to test code

- **Single Responsibility** — one Page Object = one page/component. One helper = one job. A test file tests one feature area.
- **Open/Closed** — extend a base Page Object class for shared behavior rather than editing it every time a new page needs a tweak.
- **Liskov Substitution** — a subclassed Page Object must still honor the base class's contract (don't override a method to do something unrelated).
- **Interface Segregation** — don't force every fixture/Page Object to implement methods it doesn't need; split large "god" page objects by component.
- **Dependency Inversion** — inject config, API clients, and environment values (via fixtures/params) rather than hardcoding URLs, credentials, or environment-specific values in test files.

## Naming & Independence

- Test names describe user-observable behavior and outcome: `"shows validation error when email is missing"`, not `"test3"` or `"emailValidation"`.
- Tests must be runnable in any order and in isolation — no reliance on a previous test's side effects.
- No conditional branching (`if`) inside a test to "handle" different states — that's a sign the test needs splitting or the setup needs fixing.

## Review red flags

- Assertions inside a Page Object / helper instead of the test
- A fixture that does Arrange, Act, *and* Assert
- Copy-pasted setup blocks across 3+ test files
- A test that fails intermittently with no code change (flaky — investigate via the `test-analysis` skill before "fixing" with a longer wait)
