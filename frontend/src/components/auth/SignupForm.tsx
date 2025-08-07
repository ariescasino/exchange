"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { IError } from "@/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { SubmitHandler, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import AuthService from "@/app/api/services/auth-services"
import { signupSchema } from "@/schema/user-schema"

import Loader from "../shared/loader"
import { Button } from "../ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form"
import { Input } from "../ui/input"

export default function SignupForm({ email }: { email?: string }) {
  const authService = new AuthService()
  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email,
    },
  })
  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "loading">("idle")

  const _onSubmit: SubmitHandler<
    z.infer<typeof signupSchema>
  > = async values => {
    try {
      setStatus("loading")
      await authService.register(values)
      router.push("/login")
      toast.success("Account created successfully", { position: "top-center" })
    } catch (error) {
      const err = error as IError
      toast.error(err.error.message)
    } finally {
      setStatus("idle")
    }
  }

  return (
    <form className="space-y-10" onSubmit={form.handleSubmit(_onSubmit)}>
      <Form {...form}>
        <div className="space-y-4">
          <FormField
            name="display_name"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Enter Full Name"
                    className="px-6 py-3"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="email"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="Email Address"
                    className="px-6 py-3"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="number"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="Phone Number"
                    className="px-6 py-3"
                    inputMode="tel"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />

          <FormField
            name="password"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    type="password"
                    placeholder="Enter Password"
                    className="px-6 py-3"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />
          <FormField
            name="confirm_password"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    type="password"
                    placeholder="Re Enter your password"
                    className="px-6 py-3"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />

          {/* Checkbox field */}
          <FormField
            name="agreement"
            control={form.control}
            render={({ field }) => (
              <FormItem className="flex items-start space-x-2 space-y-0">
                <FormControl>
                  <input
                    type="checkbox"
                    id="agreement"
                    {...field}
                    required
                    className="mt-1 h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                  />
                </FormControl>
                <FormLabel
                  htmlFor="agreement"
                  className="text-sm text-neutral-600"
                >
                  I agree to the Terms of Service and Privacy Policy
                </FormLabel>
              </FormItem>
            )}
          />
          <FormField
            name="marketing"
            control={form.control}
            render={({ field }) => (
              <FormItem className="flex items-start space-x-2 space-y-0">
                <FormControl>
                  <input
                    type="checkbox"
                    id="marketing"
                    {...field}
                    required
                    className="mt-1 h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                  />
                </FormControl>
                <FormLabel
                  htmlFor="marketing"
                  className="text-sm text-neutral-600"
                >
                  I want to receive marketing emails and updates
                </FormLabel>
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-[60px]">
          <div className="space-y-4">
            <Button
              disabled={status === "loading"}
              className="w-full rounded-full bg-[#0052FE] text-white hover:bg-[#0041d4]"
              type="submit"
            >
              {status === "loading" && <Loader />} Create Account
            </Button>
          </div>
          <p className="text-center text-sm">
            <span className="font-normal text-neutral-500">
              Have an account already?
            </span>{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </Form>
    </form>
  )
}
