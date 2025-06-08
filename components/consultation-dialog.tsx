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
import { useDiscordMessage } from "@/hooks/use-discord-message";
import { MessageCircle, Phone, Mail, MapPin, Loader2, Send } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(6, "Message must be at least 6 characters"),
});

type FormData = z.infer<typeof formSchema>;

type PropTypes = {
  button: React.ReactNode;
};

const ContactOption = ({
  icon: Icon,
  title,
  details,
  action,
}: {
  icon: React.ElementType;
  title: string;
  details: string;
  action: () => void;
}) => (
  <Button
    size="default"
    className="w-full justify-start items-center flex bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 p-3 border border-white/20 rounded-lg group shadow-lg hover:shadow-xl min-h-[50px]"
    onClick={action}
  >
    <div className="mr-3 flex-shrink-0 p-2 rounded-full bg-gradient-to-br from-purple-700 via-indigo-600 to-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
      <Icon strokeWidth="2" className="w-4 h-4 text-white" />
    </div>
    <div className="text-left flex-1">
      <div className="font-semibold text-sm text-white">{title}</div>
      <div className="text-xs text-zinc-300 mt-0.5">{details}</div>
    </div>
  </Button>
);

const ConsultationDialog = ({ button }: PropTypes) => {
  const { sendMessage } = useDiscordMessage();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = useTranslations("ConsultUs");
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "all",
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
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
        form.reset();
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
      <CredenzaContent className="bg-black/80 backdrop-blur-lg border border-white/30 w-full h-[100dvh] sm:h-auto sm:max-w-[500px] lg:max-w-xl overflow-y-auto shadow-2xl">
        <CredenzaHeader className="space-y-2 pb-4">
          <CredenzaTitle className="text-white text-2xl font-medium">{t("title")}</CredenzaTitle>
          <CredenzaDescription className="text-zinc-300 text-sm font-light leading-relaxed">
            {t("p-1")}
          </CredenzaDescription>
        </CredenzaHeader>

        <CredenzaBody className="space-y-4">
          {/* Quick Contact Options */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-200 mb-3">Quick Contact</h3>
            <div className="grid grid-cols-1 gap-2">
              <ContactOption
                icon={Phone}
                title="Call Us"
                details="+46(0)60- 19 99 30"
                action={() => window.open("tel:+46060199930")}
              />
              <ContactOption
                icon={Mail}
                title="Email Us"
                details="info@sprent.com"
                action={() => window.open("mailto:info@sprent.com")}
              />
              <ContactOption
                icon={MapPin}
                title="Visit Us"
                details="Terminalvägen 30, 861 36 Timrå, Sweden"
                action={() =>
                  window.open(
                    "https://www.google.com/maps/place/Sprent+AB/@62.4995886,17.3360847,17z/data=!3m1!4b1!4m6!3m5!1s0x46645fbf0cd94c1b:0xb28358ab15007031!8m2!3d62.4995886!4d17.3386596!16s%2Fg%2F11j4frhytt?hl=sv&entry=ttu&g_ep=EgoyMDI1MDEyOS4xIKXMDSoASAFQAw%3D%3D",
                    "_blank"
                  )
                }
              />
            </div>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full bg-white/20" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-black/40 backdrop-blur-sm px-4 text-xs text-zinc-300 font-medium">
                Or send us a message
              </span>
            </div>
          </div>

          {/* Enhanced Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <LabelInputContainer>
                    <Label htmlFor="name" className="text-sm font-medium text-white">
                      {t("label-1")}
                    </Label>
                    <FormControl>
                      <Input
                        id="name"
                        placeholder={t("placeholder-1")}
                        type="text"
                        className="bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 hover:border-white/40 hover:bg-white/15 h-9"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-300" />
                  </LabelInputContainer>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <LabelInputContainer>
                    <Label htmlFor="email" className="text-sm font-medium text-white">
                      {t("label-2")}
                    </Label>
                    <FormControl>
                      <Input
                        id="email"
                        placeholder={t("placeholder-2")}
                        type="email"
                        className="bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 hover:border-white/40 hover:bg-white/15 h-9"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-300" />
                  </LabelInputContainer>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <LabelInputContainer>
                    <Label htmlFor="message" className="text-sm font-medium text-white">
                      {t("label-3")}
                    </Label>
                    <FormControl>
                      <Textarea
                        id="message"
                        placeholder={t("placeholder-3")}
                        rows={3}
                        className="bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200 hover:border-white/40 hover:bg-white/15 resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs text-red-300" />
                  </LabelInputContainer>
                )}
              />

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="default"
                  size="sm"
                  disabled={loading}
                  className="w-full text-white bg-gradient-to-br from-purple-700 via-indigo-600 to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none border-0"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("button-4")}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>{t("button-3")}</span>
                      <Send className="w-4 h-4" />
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </Form>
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
  return <div className={cn("flex flex-col space-y-1.5 w-full", className)}>{children}</div>;
};

export default ConsultationDialog;
