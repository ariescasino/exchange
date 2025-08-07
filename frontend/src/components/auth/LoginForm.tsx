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
import { loginSchema } from "@/schema/user-schema"

import Loader from "../shared/loader"
import { Button } from "../ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "../ui/form"
import { Input } from "../ui/input"

export default function LoginForm({
  redirect,
}: {
  redirect: string | undefined
}) {
  const authService = new AuthService()
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
  })
  const router = useRouter()
  const [status, setStatus] = useState<"idle" | "loading">("idle")

  const _onSubmit: SubmitHandler<
    z.infer<typeof loginSchema>
  > = async values => {
    try {
      setStatus("loading")
      await authService.login(values)
      router.push(redirect || "/dashboard")
      toast.success("Login successfull", { position: "top-center" })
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
            name="password"
            control={form.control}
            render={({ field, fieldState: { error } }) => (
              <FormItem className="space-y-2">
                <FormControl>
                  <Input
                    {...field}
                    type="password"
                    placeholder="Email Password"
                    className="px-6 py-3"
                  />
                </FormControl>
                <FormMessage>{error?.message}</FormMessage>
              </FormItem>
            )}
          />
          <p>
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-[#0052FE] hover:underline"
            >
              Forgot Password
            </Link>
          </p>
        </div>

        <div className="space-y-[60px]">
          <div className="space-y-4">
            <Button
              disabled={status === "loading"}
              className="w-full rounded-full bg-[#0052FE] text-white hover:bg-[#0041d4]"
              type="submit"
            >
              {status === "loading" && <Loader />}
              Sign in
            </Button>
          </div>
          <p className="text-center text-sm">
            <span className="font-normal text-neutral-500">
              Don&apos;t have an account already?
            </span>{" "}
            <Link
              href="/register"
              className="font-medium text-[#0052FE] hover:underline"
            >
              Sign up now
            </Link>
          </p>
        </div>
      </Form>
    </form>
  )
}
