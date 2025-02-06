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
import { Rocket } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { sendConsultationEmail } from "@/actions/send-consultation-email.action";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

type PropTypes = {
  button: React.ReactNode;
};

const ConsultationDialog = ({ button }: PropTypes) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = useTranslations("ConsultUs");
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      const result = await sendConsultationEmail(data);

      if (!result.errorMessage) {
        toast({
          description: t("success-message"),
          duration: 5000,
        });
        reset();
        setIsOpen(false);
      } else {
        toast({
          variant: "destructive",
          title: t("error-title"),
          description: result.errorMessage || t("error-default"),
          duration: 5000,
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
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
      <CredenzaTrigger asChild>
        {button}
        {/* <Button iconPlacement="right" Icon={ArrowRight}>
          {section === "hero" ? t("button") : t("button-2")}
        </Button> */}
      </CredenzaTrigger>
      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>{t("title")}</CredenzaTitle>
          <CredenzaDescription>{t("p-1")}</CredenzaDescription>
        </CredenzaHeader>
        <CredenzaBody>
          <form className="mb-6 lg:mb-0" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col space-y-2 mb-4">
              <LabelInputContainer>
                <Label htmlFor="name">{t("label-1")}</Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder={t("placeholder-1")}
                  type="text"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="email">{t("label-2")}</Label>
                <Input
                  id="email"
                  {...register("email")}
                  placeholder={t("placeholder-2")}
                  type="email"
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <span className="text-red-500 text-sm">{errors.email.message}</span>
                )}
              </LabelInputContainer>
              <LabelInputContainer>
                <Label htmlFor="message">{t("label-3")}</Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder={t("placeholder-3")}
                  rows={5}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <span className="text-red-500 text-sm">{errors.message.message}</span>
                )}
              </LabelInputContainer>
            </div>
            <Button
              variant="shine"
              disabled={loading || !isValid}
              className="w-full lg:w-auto"
              type="submit"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {t("button-4")}
                </div>
              ) : (
                <>
                  {t("button-3")} <Rocket size={20} className="pl-2" />
                </>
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
