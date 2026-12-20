import type { Type } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';

export interface Rendered<T> {
  readonly fixture: ComponentFixture<T>;
  readonly host: HTMLElement;
  readonly setInput: (name: string, value: unknown) => Promise<void>;
}

export const renderComponent = async <T>(
  component: Type<T>,
  inputs: Record<string, unknown> = {},
): Promise<Rendered<T>> => {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();

  const setInput = async (name: string, value: unknown) => {
    fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
  };

  return { fixture, host: fixture.nativeElement as HTMLElement, setInput };
};

export const textOf = (element: Element | null | undefined): string =>
  (element?.textContent ?? '').replace(/\s+/g, ' ').trim();
