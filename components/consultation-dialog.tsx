"use client";

import {
  Credenza,
  CredenzaBody,
  CredenzaContent,
  CredenzaDescription,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
import React, { useState } from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { sendConsultationEmail } from "@/actions/send-consultation-email.action";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaperPlaneIcon } from "@radix-ui/react-icons";
import { useDiscordMessage } from "@/hooks/use-discord-message";
import { MessageCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(6, "Message must be at least 6 characters"),
});

type FormData = z.infer<typeof formSchema>;

type PropTypes = {
  button: React.ReactNode;
};

const ConsultationDialog = ({ button }: PropTypes) => {
  const { sendMessage } = useDiscordMessage();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = useTranslations("ConsultUs");
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onSubmit", // Changed from onChange to onSubmit
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      const result = await sendConsultationEmail(data);

      if (!result.errorMessage) {
        // Send Discord message
        await sendMessage(
          `🎉 New Consultation Request!\n**Name:** ${data.name}\n**Email:** ${data.email}\n**Message:** ${data.message}`
        );

        // Show success toast
        toast({
          title: "Success",
          description: t("success-message"),
          duration: 5000,
        });

        // Reset form and close dialog
        reset();
        setIsOpen(false);
      } else {
        // Show error toast with specific message
        toast({
          variant: "destructive",
          title: t("error-title"),
          description: result.errorMessage || t("error-default"),
          duration: 5000,
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      // Show error toast
      toast({
        variant: "destructive",
        title: t("error-title"),
        description: t("error-default"),
        duration: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Credenza open={isOpen} onOpenChange={setIsOpen}>
      <CredenzaTrigger asChild>{button}</CredenzaTrigger>
      <CredenzaContent className="">
        <CredenzaHeader>
          <CredenzaTitle className="text-black">{t("title")}</CredenzaTitle>
          <CredenzaDescription className="text-black">{t("p-1")}</CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody>
          <form className="mb-6 lg:mb-0" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col space-y-4 mb-6">
              <LabelInputContainer>
                <Label htmlFor="name" className="">
                  {t("label-1")}
                </Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder={t("placeholder-1")}
                  type="text"
                  className=""
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <span className="text-destructive text-sm">{errors.name.message}</span>
                )}
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="email" className="">
                  {t("label-2")}
                </Label>
                <Input
                  id="email"
                  {...register("email")}
                  placeholder={t("placeholder-2")}
                  type="email"
                  className=""
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <span className="text-destructive text-sm">{errors.email.message}</span>
                )}
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="message" className="">
                  {t("label-3")}
                </Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder={t("placeholder-3")}
                  rows={5}
                  className="-transparent"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <span className="text-destructive text-sm">{errors.message.message}</span>
                )}
              </LabelInputContainer>
            </div>
            <Button
              variant="default"
              disabled={loading}
              className="w-full lg:w-auto text-white"
              type="submit"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {t("button-4")}
                </div>
              ) : (
                <div className="flex items-center">
                  <span>{t("button-3")}</span>
                  <MessageCircle className="ml-2 h-5 w-5" />
                </div>
              )}
            </Button>
          </form>
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("flex flex-col space-y-2 w-full", className)}>{children}</div>;
};

export default ConsultationDialog;
