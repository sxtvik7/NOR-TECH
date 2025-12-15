import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, MapPin, Clock, Loader2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { projectTypes, parkingSystems } from "@/constants/contact";
import Seo from "@/seo/Seo";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),

  phoneNumber: z
    .string()
    .regex(/^[0-9+ ]{8,15}$/, "Valid phone number is required"),

  companyName: z.string().optional().or(z.literal("")),

  email: z
    .string()
    .email("Valid email is required")
    .optional()
    .or(z.literal("")),

  projectLocation: z.string().optional().or(z.literal("")),

  projectType: z.string().optional().or(z.literal("")),

  parkingSystem: z.string().optional().or(z.literal("")),

  numberOfCars: z
    .string()
    .optional()
    .transform((val) => (val && val.trim() !== "" ? Number(val) : null))
    .refine(
      (val) => val === null || (!isNaN(val) && val > 0),
      "Enter a valid number"
    ),

  message: z.string().optional().or(z.literal("")),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      phoneNumber: "",
      email: "",
      projectLocation: "",
      projectType: "",
      parkingSystem: "",
      numberOfCars: null,
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      const payload = {
        ...data,
        numberOfCars: data.numberOfCars,
        email: data.email || null,
        companyName: data.companyName || null,
        projectLocation: data.projectLocation || null,
        projectType: data.projectType || null,
        parkingSystem: data.parkingSystem || null,
        message: data.message || null,
      };

      return apiRequest("POST", "/api/enquiries", payload);
    },
    onSuccess: () => {
      toast({
        title: "Enquiry Submitted",
        description: "Thank you! We will contact you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  return (
    <>
      <main className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h1
              className="text-4xl lg:text-5xl font-bold text-foreground mb-6"
              data-testid="text-contact-title"
            >
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ready to discuss your parking requirements? Fill out the form
              below and our team will get back to you within 24 hours with a
              customized solution.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle>Request a Quote</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-6"
                    >
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Your full name"
                                  {...field}
                                  data-testid="input-fullname"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="companyName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company / Organization</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Company name"
                                  {...field}
                                  data-testid="input-company"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phoneNumber"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="+91 98XX XXX XXX"
                                  {...field}
                                  data-testid="input-phone"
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
                            <FormItem>
                              <FormLabel>Email Address *</FormLabel>
                              <FormControl>
                                <Input
                                  type="email"
                                  placeholder="you@company.com"
                                  {...field}
                                  data-testid="input-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="projectLocation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Project Location (City / Area)
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="e.g., Andheri West, Mumbai"
                                {...field}
                                data-testid="input-location"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="projectType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Type of Project</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger data-testid="select-project-type">
                                    <SelectValue placeholder="Select project type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {projectTypes.map((type) => (
                                    <SelectItem key={type} value={type}>
                                      {type}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="parkingSystem"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Parking System Required</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger data-testid="select-parking-system">
                                    <SelectValue placeholder="Select parking system" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {parkingSystems.map((system) => (
                                    <SelectItem key={system} value={system}>
                                      {system}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="numberOfCars"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Approximate Number of Cars</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="e.g., 20"
                                value={field.value ?? ""}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  field.onChange(val === "" ? "" : val);
                                }}
                                data-testid="input-cars"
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
                          <FormItem>
                            <FormLabel>Message / Project Details</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Please share any specific requirements or questions..."
                                className="min-h-[120px] resize-none"
                                {...field}
                                data-testid="input-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {mutation.isError && (
                        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-md text-sm text-destructive">
                          Failed to submit your enquiry. Please try again or
                          contact us directly at +91 9892 201 911.
                        </div>
                      )}

                      {mutation.isSuccess && (
                        <div className="p-4 bg-primary/10 border border-primary/20 rounded-md text-sm text-foreground">
                          Thank you! Your enquiry has been submitted. We will
                          contact you within 24 hours.
                        </div>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full sm:w-auto"
                        disabled={mutation.isPending}
                        data-testid="button-submit"
                      >
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          "Request a Quote"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Registered Office
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Jogeshwari (West), Mumbai, India
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Branch Office
                        </p>
                        <p className="text-sm text-muted-foreground">
                          CBD Belapur, Navi Mumbai, India
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Phone
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <a
                            href="tel:+919892201911"
                            className="hover:text-foreground"
                          >
                            +91 9892 201 911
                          </a>
                          <br />
                          <a
                            href="tel:+919769014911"
                            className="hover:text-foreground"
                          >
                            +91 9769 014 911
                          </a>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          Email
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <a
                            href="mailto:nortechcps@gmail.com"
                            className="hover:text-foreground"
                          >
                            nortechcps@gmail.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm mb-1">
                        Response Time
                      </p>
                      <p className="text-sm text-muted-foreground">
                        We typically respond to enquiries within 24 hours on
                        business days. For urgent matters, please call us
                        directly.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-muted/50 rounded-lg p-6">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Note:</strong> We serve
                  primarily in the Mumbai Metropolitan Region. For projects
                  outside this area, please mention the location in your enquiry
                  and we'll assess feasibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
