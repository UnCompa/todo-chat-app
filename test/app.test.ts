import { faker } from '@faker-js/faker';
import { describe, expect, it, vi } from 'vitest';

function sendEmail(email: string) {
  return `Email sent to ${email}`;
}

describe('sendEmail', () => {
  it('envía email correctamente', () => {
    const email = faker.internet.email();
    const result = sendEmail(email);
    expect(result).toBe(`Email sent to ${email}`);
  });

  it('usa un mock de función', () => {
    const mockFn = vi.fn().mockReturnValue('mocked!');
    expect(mockFn()).toBe('mocked!');
    expect(mockFn).toHaveBeenCalled();
  });
});
