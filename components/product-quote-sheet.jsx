"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const FILE_OPTIONS = ["À composer", "Fichier prêt à imprimer", "Fichier à vérifier"];

function initialChoices(groups) {
  return Object.fromEntries(groups.map((group) => [group.id, group.options[0] || ""]));
}

function optionId(prefix, option) {
  return `${prefix}-${String(option).replace(/[^a-zA-Z0-9]+/g, "-")}`;
}

function QuoteSelect({ id, value, onChange, options, placeholder }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} className="mt-2 w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ProductQuoteSheet({ product, image, groups, example }) {
  const [choices, setChoices] = useState(() => initialChoices(groups));
  const [file, setFile] = useState(FILE_OPTIONS[0]);
  const [quantity, setQuantity] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const formatGroup = groups.find((group) => group.id === "format");
  const otherGroups = groups.filter((group) => group.id !== "format");

  const mailto = useMemo(() => {
    const lines = [
      `Produit : ${product.name}`,
      product.reference ? `Référence : ${product.reference}` : "",
      product.family ? `Famille : ${product.family}` : "",
      "",
      ...groups.map((group) => `${group.label} : ${choices[group.id] || ""}`),
      `Fichier d’impression : ${file}`,
      `Quantité : ${quantity}`,
      `Téléphone : ${phone}`,
      `Nom : ${name}`,
      `Société : ${company}`,
      `E-mail : ${email}`,
      "",
      message,
    ].filter((line, index, all) => line !== "" || all[index - 1] !== "");
    const subject = `Demande de prix — ${product.name}`;
    return `mailto:service@hdnextia.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [choices, company, email, file, groups, message, name, phone, product, quantity]);

  function onSubmit(event) {
    event.preventDefault();
    if (!quantity || Number(quantity) < 1) {
      setError("Indiquez une quantité.");
      return;
    }
    if (!name.trim() || !email.trim()) {
      setError("Indiquez votre nom et votre e-mail.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Indiquez un e-mail valide.");
      return;
    }
    if (!consent) {
      setError("Acceptez d’être contacté pour cette demande.");
      return;
    }
    setError("");
    setSent(true);
    window.location.href = mailto;
  }

  const highlights = [
    choices.format,
    choices.support || choices.taille,
    choices.finition || choices.impression,
  ].filter(Boolean);

  return (
    <section className="quote-sheet">
      <div className="quote-sheet-bar">
        <Link href="/catalogue">Retour au catalogue</Link>
        <p>Demande de prix · sans prix affiché</p>
      </div>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <form className="order-2 lg:order-1 lg:col-span-7" onSubmit={onSubmit} noValidate>
          <h3 className="text-xl font-semibold text-foreground">Demande de prix</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Choisissez les caractéristiques, puis indiquez vos coordonnées. Le prix n’est pas affiché.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-6">
            {formatGroup && (
              <div className="col-span-full">
                <Label className="mb-4 block font-semibold text-foreground">
                  {formatGroup.label}
                  <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  value={choices[formatGroup.id] || ""}
                  onValueChange={(value) => setChoices((current) => ({ ...current, [formatGroup.id]: value }))}
                >
                  {formatGroup.options.map((option) => {
                    const id = optionId("quote-format", option);
                    const selected = choices[formatGroup.id] === option;
                    return (
                      <label
                        key={option}
                        htmlFor={id}
                        className={cn(
                          "relative block cursor-pointer rounded-md border bg-background transition",
                          selected ? "border-primary/20 ring-2 ring-primary/20" : "border-border",
                        )}
                      >
                        <div className="flex items-start space-x-3 px-4 py-4">
                          <RadioGroupItem value={option} id={id} className="mt-0.5" />
                          <span className="text-sm font-medium text-foreground">{option}</span>
                        </div>
                      </label>
                    );
                  })}
                </RadioGroup>
              </div>
            )}
            {otherGroups.map((group) => {
              const wide = group.options.some((option) => option.length > 34);
              return (
                <div key={group.id} className={wide ? "col-span-full" : "col-span-full sm:col-span-3"}>
                  <Label htmlFor={`quote-${group.id}`} className="font-medium">
                    {group.label}
                  </Label>
                  <QuoteSelect
                    id={`quote-${group.id}`}
                    value={choices[group.id] || ""}
                    onChange={(value) => setChoices((current) => ({ ...current, [group.id]: value }))}
                    options={group.options}
                    placeholder={group.label}
                  />
                </div>
              );
            })}
            <div className="col-span-full sm:col-span-3">
              <Label htmlFor="quote-file" className="font-medium">
                Fichier d’impression
              </Label>
              <QuoteSelect
                id="quote-file"
                value={file}
                onChange={setFile}
                options={FILE_OPTIONS}
                placeholder="Fichier d’impression"
              />
              <p className="mt-2 text-sm text-muted-foreground">
                Indiquez si le fichier est prêt ou s’il reste à composer.
              </p>
            </div>
            <div className="col-span-full sm:col-span-3">
              <Label htmlFor="quote-quantity" className="font-medium">
                Quantité<span className="text-red-500">*</span>
              </Label>
              <Input
                id="quote-quantity"
                type="number"
                min="1"
                inputMode="numeric"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className="mt-2"
              />
            </div>
            <Separator className="col-span-full my-4" />
            <div className="col-span-full sm:col-span-3">
              <Label htmlFor="quote-name" className="font-medium">
                Nom<span className="text-red-500">*</span>
              </Label>
              <Input
                id="quote-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className="mt-2"
              />
            </div>
            <div className="col-span-full sm:col-span-3">
              <Label htmlFor="quote-company" className="font-medium">
                Société
              </Label>
              <Input
                id="quote-company"
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                autoComplete="organization"
                className="mt-2"
              />
            </div>
            <div className="col-span-full">
              <Label htmlFor="quote-email" className="font-medium">
                E-mail<span className="text-red-500">*</span>
              </Label>
              <Input
                id="quote-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                className="mt-2"
              />
            </div>
            <div className="col-span-full sm:col-span-3">
              <Label htmlFor="quote-phone" className="font-medium">
                Téléphone
              </Label>
              <Input
                id="quote-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                className="mt-2"
              />
            </div>
            <div className="col-span-full">
              <Label htmlFor="quote-message" className="font-medium">
                Message
              </Label>
              <Textarea
                id="quote-message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-2"
              />
            </div>
            <label className="col-span-full flex items-start gap-2 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-0.5"
              />
              <span>J’accepte d’être contacté pour cette demande.</span>
            </label>
          </div>
          {error && (
            <p className="quote-sheet-error mt-4 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          {sent && (
            <p className="quote-sheet-sent mt-4 text-sm text-primary" role="status">
              Votre demande est prête. <a href={mailto}>Ouvrir le message</a>
            </p>
          )}
          <Separator className="my-6" />
          <div className="flex items-center justify-end space-x-4">
            <Button type="button" variant="outline" className="whitespace-nowrap" asChild>
              <Link href="/catalogue">Retour au catalogue</Link>
            </Button>
            <Button type="submit" className="quote-sheet-submit whitespace-nowrap">
              Envoyer la demande
            </Button>
          </div>
        </form>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <Card className="bg-muted">
            <img src={image.src} alt={image.alt} width={900} height={520} className="quote-sheet-photo" />
            <CardContent className="pt-6">
              <h1 className="text-sm font-semibold text-foreground">{product.name}</h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.family}</p>
              {product.summary && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.summary}</p>
              )}
              {example && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Exemple de configuration. Les caractéristiques sont à confirmer pour votre projet.
                </p>
              )}
              <ul className="mt-4 space-y-1">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center space-x-2 py-1.5 text-foreground">
                    <CircleCheck className="h-5 w-5 shrink-0 text-primary" />
                    <span className="truncate text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/catalogue" className="mt-4 inline-flex items-center gap-1 text-sm text-primary">
                Retour au catalogue
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
