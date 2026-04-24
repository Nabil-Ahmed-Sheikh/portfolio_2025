import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { addDoc, collection } from 'firebase/firestore';
import ContactForm from '../ContactForm';

describe('ContactForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('initial render', () => {
    it('renders the "Contact Me" heading', () => {
      render(<ContactForm />);
      expect(screen.getByRole('heading', { name: 'Contact Me' })).toBeInTheDocument();
    });

    it('renders a Name input with default value', () => {
      render(<ContactForm />);
      expect(screen.getByLabelText('Name:')).toHaveValue('John Doe');
    });

    it('renders an Email input with default value', () => {
      render(<ContactForm />);
      expect(screen.getByLabelText('Email:')).toHaveValue('fake@example.com');
    });

    it('renders a Message textarea with default value', () => {
      render(<ContactForm />);
      expect(screen.getByLabelText('Message:')).toHaveValue('Hello, this is a test message.');
    });

    it('renders a Send submit button', () => {
      render(<ContactForm />);
      expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
    });
  });

  describe('controlled input behavior', () => {
    it('updates the name field value when the user types', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      const nameInput = screen.getByLabelText('Name:');
      await user.clear(nameInput);
      await user.type(nameInput, 'Jane Smith');
      expect(nameInput).toHaveValue('Jane Smith');
    });

    it('updates the email field value when the user types', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      const emailInput = screen.getByLabelText('Email:');
      await user.clear(emailInput);
      await user.type(emailInput, 'jane@test.com');
      expect(emailInput).toHaveValue('jane@test.com');
    });

    it('updates the message textarea value when the user types', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      const msgInput = screen.getByLabelText('Message:');
      await user.clear(msgInput);
      await user.type(msgInput, 'Hello there');
      expect(msgInput).toHaveValue('Hello there');
    });
  });

  describe('form submission', () => {
    it('calls addDoc exactly once on submit', async () => {
      render(<ContactForm />);
      fireEvent.submit(screen.getByRole('button', { name: 'Send' }).closest('form')!);
      await waitFor(() => {
        expect(vi.mocked(addDoc)).toHaveBeenCalledOnce();
      });
    });

    it('calls collection with (db, "contacts") on submit', async () => {
      render(<ContactForm />);
      fireEvent.submit(screen.getByRole('button', { name: 'Send' }).closest('form')!);
      await waitFor(() => {
        expect(vi.mocked(collection)).toHaveBeenCalledWith({}, 'contacts');
      });
    });

    it('passes name, email, message, and createdAt in the addDoc call', async () => {
      render(<ContactForm />);
      fireEvent.submit(screen.getByRole('button', { name: 'Send' }).closest('form')!);
      await waitFor(() => {
        const [, data] = vi.mocked(addDoc).mock.calls[0];
        expect(data).toMatchObject({
          name: 'John Doe',
          email: 'fake@example.com',
          message: 'Hello, this is a test message.',
          createdAt: expect.any(Date),
        });
      });
    });

    it('does not throw when addDoc rejects', async () => {
      vi.mocked(addDoc).mockRejectedValueOnce(new Error('Firestore error'));
      render(<ContactForm />);
      expect(() =>
        fireEvent.submit(screen.getByRole('button', { name: 'Send' }).closest('form')!)
      ).not.toThrow();
    });

    it('prevents default form submission behavior', () => {
      render(<ContactForm />);
      const form = screen.getByRole('button', { name: 'Send' }).closest('form')!;
      const event = new Event('submit', { bubbles: true, cancelable: true });
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
      form.dispatchEvent(event);
      expect(preventDefaultSpy).toHaveBeenCalled();
    });
  });
});
