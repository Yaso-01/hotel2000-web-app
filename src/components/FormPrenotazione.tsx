"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z
  .object({
    nome: z.string().min(2, "Nome richiesto (minimo 2 caratteri)"),
    cognome: z.string().min(2, "Cognome richiesto"),
    email: z.string().email("Email non valida"),
    telefono: z
      .string()
      .regex(/^(\+39)?[\s.-]?3\d{2}[\s.-]?\d{6,7}$|^(\+39)?[\s.-]?0\d{1,3}[\s.-]?\d{4,8}$/, "Numero di telefono italiano non valido"),
    checkIn: z.string().min(1, "Data di check-in richiesta"),
    checkOut: z.string().min(1, "Data di check-out richiesta"),
    ospiti: z.enum(["1 Adulto", "2 Adulti", "3 Adulti", "Famiglia"]),

    note: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.checkIn || !data.checkOut) return true;
      return new Date(data.checkOut) > new Date(data.checkIn);
    },
    { message: "Il check-out deve essere successivo al check-in", path: ["checkOut"] }
  );

type FormData = z.infer<typeof schema>;

export default function FormPrenotazione({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { ospiti: "2 Adulti" },
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/prenota", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
        setErrorMsg(json.error ?? "Si è verificato un errore. Riprova.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Errore di rete. Controlla la connessione e riprova.");
    }
  };

  if (compact) {
    return (
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col md:flex-row items-end gap-4 w-full bg-white p-4 rounded-sm border border-zinc-200 shadow-sm relative z-20"
        noValidate
      >
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold uppercase text-zinc-500 mb-1" htmlFor="checkIn">Check-in</label>
          <input
            id="checkIn"
            type="date"
            {...register("checkIn")}
            className={`w-full border-b-2 py-2 text-sm focus:outline-none focus:border-yellow-500 transition-colors bg-transparent ${errors.checkIn ? "border-red-400" : "border-zinc-300"}`}
          />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold uppercase text-zinc-500 mb-1" htmlFor="checkOut">Check-out</label>
          <input
            id="checkOut"
            type="date"
            {...register("checkOut")}
            className={`w-full border-b-2 py-2 text-sm focus:outline-none focus:border-yellow-500 transition-colors bg-transparent ${errors.checkOut ? "border-red-400" : "border-zinc-300"}`}
          />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold uppercase text-zinc-500 mb-1" htmlFor="ospiti">Ospiti</label>
          <select
            id="ospiti"
            {...register("ospiti")}
            className={`w-full border-b-2 py-2 text-sm focus:outline-none focus:border-yellow-500 transition-colors bg-transparent ${errors.ospiti ? "border-red-400" : "border-zinc-300"}`}
          >
            <option>1 Adulto</option>
            <option>2 Adulti</option>
            <option>3 Adulti</option>
            <option>Famiglia</option>
          </select>
        </div>
        <div className="w-full md:w-auto mt-4 md:mt-0">
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full md:w-auto bg-[#fbc02d] text-black font-bold px-8 py-3 text-sm uppercase tracking-wide hover:bg-[#f8bd2a] transition-colors rounded-sm shadow-sm disabled:opacity-60"
          >
            {status === "loading" ? "..." : "Verifica"}
          </button>
        </div>
        {/* Gestione errori invisibile o piccola sotto */}
        {(errors.checkIn || errors.checkOut || errors.ospiti || status === "error") && (
          <div className="absolute top-full left-0 mt-2 bg-red-50 text-red-800 px-3 py-1 text-xs rounded border border-red-200">
            {errorMsg || "Controlla i campi inseriti"}
          </div>
        )}
        {status === "success" && (
          <div className="absolute top-full left-0 mt-2 bg-green-50 text-green-800 px-3 py-1 text-xs rounded border border-green-200">
            Richiesta inviata.
          </div>
        )}
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      {/* Row 1: Dates + Ospiti */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="checkIn">
            Check-in *
          </label>
          <input
            id="checkIn"
            type="date"
            {...register("checkIn")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.checkIn ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.checkIn && (
            <p className="text-red-500 text-xs mt-1">{errors.checkIn.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="checkOut">
            Check-out *
          </label>
          <input
            id="checkOut"
            type="date"
            {...register("checkOut")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.checkOut ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.checkOut && (
            <p className="text-red-500 text-xs mt-1">{errors.checkOut.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="ospiti">
            Ospiti *
          </label>
          <select
            id="ospiti"
            {...register("ospiti")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white rounded-sm ${
              errors.ospiti ? "border-red-400" : "border-zinc-300"
            }`}
          >
            <option>1 Adulto</option>
            <option>2 Adulti</option>
            <option>3 Adulti</option>
            <option>Famiglia</option>
          </select>
          {errors.ospiti && (
            <p className="text-red-500 text-xs mt-1">{errors.ospiti.message}</p>
          )}
        </div>
      </div>

      {/* Row 2: Nome + Cognome */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="nome">
            Nome *
          </label>
          <input
            id="nome"
            type="text"
            placeholder="Mario"
            {...register("nome")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.nome ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.nome && (
            <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="cognome">
            Cognome *
          </label>
          <input
            id="cognome"
            type="text"
            placeholder="Rossi"
            {...register("cognome")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.cognome ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.cognome && (
            <p className="text-red-500 text-xs mt-1">{errors.cognome.message}</p>
          )}
        </div>
      </div>

      {/* Row 3: Email + Telefono */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            type="email"
            placeholder="mario@email.com"
            {...register("email")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.email ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1" htmlFor="telefono">
            Telefono *
          </label>
          <input
            id="telefono"
            type="tel"
            placeholder="+39 333 1234567"
            {...register("telefono")}
            className={`w-full border px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors rounded-sm ${
              errors.telefono ? "border-red-400" : "border-zinc-300"
            }`}
          />
          {errors.telefono && (
            <p className="text-red-500 text-xs mt-1">{errors.telefono.message}</p>
          )}
        </div>
      </div>

      {/* Note opzionali */}
      <div>
        <label className="block text-sm font-semibold mb-1" htmlFor="note">
          Note (opzionale)
        </label>
        <textarea
          id="note"
          rows={3}
          placeholder="Esigenze particolari, orario di arrivo previsto..."
          {...register("note")}
          className="w-full border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:border-black transition-colors resize-none rounded-sm"
        />
      </div>

      {/* Feedback */}
      {status === "success" && (
        <div className="bg-green-50 border border-green-300 text-green-800 px-4 py-3 text-sm rounded-sm">
          ✓ Richiesta inviata con successo! Riceverai una conferma via email a breve.
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 text-sm rounded-sm">
          ✗ {errorMsg}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto bg-[#fbc02d] text-black font-bold px-10 py-3 text-sm uppercase tracking-wide hover:bg-[#f8bd2a] transition-colors rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Invio in corso..." : "Invia Richiesta"}
      </button>
    </form>
  );
}
