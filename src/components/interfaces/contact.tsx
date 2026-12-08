"use client";

import { formSchema, type Inputs } from "@/validations/formValidations";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { useLoading } from "@/hooks/useLoading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { WhatsAppIcon } from "../icons";
import emailjs from "@emailjs/browser";
import Link from "next/link";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    FormLabel,
} from "@/components/ui/form";

export default function Contact() {
    const [status, setStatus] = useState<"success" | "error" | null>(null);
    const { finishLoading, isLoading, startLoading } = useLoading();
    const form = useForm<Inputs>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            email: "",
            message: "",
        },
    });

    const onSubmit = async (data: Inputs) => {
        setStatus(null);
        startLoading();
        try {
            const result = await emailjs.send(
                "service_5se41gu",
                "template_rg34xt8",
                data,
                "nzfKdp7ymZzA0-8K_"
            );
            console.log("Mensaje enviado con éxito:", result);
            setStatus("success");
            form.reset();
        } catch (error) {
            console.error("Error al enviar el mensaje:", error);
            setStatus("error");
        }
        finishLoading();
    };

    return (
        <section id="Contacto" className="pb-[100px] pt-[55px] max-[760px]:pb-[60px] max-[760px]:pt-[35px]">
            <div className="container px-0">
                <div className="mx-auto flex flex-col justify-between gap-10 lg:flex-row lg:gap-28">
                    <div className="mx-auto flex w-full max-w-lg flex-col justify-between gap-10">
                        <div className="text-center space-y-4 lg:text-left">
                            <h2 className="text-[clamp(36px,4.5vw,64px)] font-[450] leading-[1.1] tracking-[-.055em] text-foreground">
                                ¿Creamos algo juntos?
                            </h2>
                            <p className="text-muted-foreground mt-5 text-base leading-8">
                                ¿Tienes una idea en mente? ¿Quieres crear una
                                aplicación web, de escritorio o Android? Estoy aquí para ayudarte
                                a hacerla realidad. Con mi experiencia en
                                desarrollo de software, puedo ayudarte a
                                convertir tu visión en una aplicación funcional
                                y atractiva. No dudes en ponerte en contacto
                            </p>
                        </div>
                        <div className="mx-auto w-fit lg:mx-0">
                            <h3 className="mb-6 text-center text-primary text-2xl font-semibold dark:text-zinc-200 lg:text-left">
                                Detalles de contacto
                            </h3>
                            <ul className="ml-4 list-disc space-y-2 text-secondary-700">
                                <li>
                                    <span className="font-bold">
                                        Teléfono:&nbsp;
                                    </span>
                                    <a
                                        href="tel:+542646216944"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-secondary-700 hover:text-secondary-900 dark:text-zinc-200 dark:hover:text-zinc-100"
                                    >
                                        (+54) 264 621 6944
                                    </a>
                                </li>
                                <li>
                                    <span className="font-bold">
                                        Email:&nbsp;
                                    </span>
                                    <a
                                        href="mailto:juan.exequiel.morales@gmail.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-secondary-700 hover:text-secondary-900 dark:text-zinc-200 dark:hover:text-zinc-100"
                                    >
                                        juan.exequiel.morales@gmail.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="mx-auto flex w-full max-w-screen-lg flex-col justify-center gap-6 rounded-sm bg-card p-6 md:p-10">
                        <h3 className="mb-6 text-center text-primary text-2xl font-semibold dark:text-zinc-200 lg:text-left">
                            <span className="text-2xl font-semibold text-primary dark:text-zinc-200">
                                Contame sobre tu proyecto
                            </span>
                        </h3>
                        <Form {...form}>
                            <form
                                id="form"
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="flex gap-4 flex-col justify-center items-start"
                            >
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel>Nombre y apellido</FormLabel>
                                            <FormControl>
                                                <Input
                                                    className="min-h-12 rounded-[3px] bg-background"
                                                    autoComplete="name"
                                                    placeholder="Tu nombre"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input
                                                    className="min-h-12 rounded-[3px] bg-background"
                                                    autoComplete="email"
                                                    type="email"
                                                    placeholder="Email"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem className="w-full">
                                            <FormLabel>Mensaje</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    className="min-h-[140px] resize-y rounded-[3px] bg-background"
                                                    placeholder="Escribime un mensaje"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="flex flex-col sm:flex-row gap-4 w-full">
                                    <Button
                                        type="submit"
                                        className="w-full shadow sm:w-auto"
                                        variant="default"
                                        disabled={isLoading}
                                    >
                                        {isLoading
                                            ? "Enviando..."
                                            : "Envíame un Email"}
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="w-full sm:w-auto text-foreground group"
                                    >
                                        <Link
                                            href="https://wa.me/542646216944"
                                            target="_blank"
                                        >
                                            Háblame al WhatsApp
                                            <WhatsAppIcon className="ml-2 fill-current" />
                                        </Link>
                                    </Button>
                                </div>
                            <p role="status" aria-live="polite" className="text-sm">{status === "success" ? "¡Gracias! Tu mensaje se envió correctamente." : status === "error" ? "No se pudo enviar el mensaje. Podés intentar nuevamente o escribirme por WhatsApp." : ""}</p>
                            </form>
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    );
}
