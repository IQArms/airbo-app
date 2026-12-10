"use client";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
export function LogoutButton() { return <button aria-label="Kijelentkezés" onClick={() => signOut({ callbackUrl: "/" })} className="rounded-full border border-ink/10 bg-white p-2"><LogOut size={17}/></button>; }
