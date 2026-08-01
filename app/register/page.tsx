'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import FactsSection from '../../components/layout/FactsSection';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push('/dashboard');
  }

  return (
    <>
      <main className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8">
          <h1 className="text-2xl font-semibold text-center mb-1">
            Creează un cont
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
            Completează datele pentru a începe
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="name"
              type="text"
              label="Nume"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Numele tău"
            />

            <Input
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nume@exemplu.com"
            />

            <Input
              id="password"
              type="password"
              label="Parolă"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />

            <Input
              id="confirmPassword"
              type="password"
              label="Confirmă parola"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />

            <Button type="submit" className="w-full">
              Creează cont
            </Button>
          </form>

          <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
            Ai deja cont?{' '}
            <Link href="/login" className="text-blue-600 hover:underline">
              Autentifică-te
            </Link>
          </p>
        </div>
      </main>
      <FactsSection />
    </>
  );
}
