'use client';

import Map from "@/components/Map";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner"
export default function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyToClipboard = (text:string) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        toast("Email copied to clipboard!")

      })
      .catch(() => {
        toast("Failed to copy.")
      });
  };


  return (
    <main className="flex justify-between gap-16 h-full flex-col md:flex-row">
      <div className="w-full flex flex-col gap-3 text-neutral-300 md:w-1/2">
          <p className="flex justify-left items-center gap-1"><img src="/location-dot-solid.svg" alt="location-dot-solid" className="h-6 w-6"/> Pavlograd, Ukraine</p>
          <p className="flex justify-left items-center gap-1 cursor-pointer transition-all duration-300 hover:underline" onClick={() => copyToClipboard("nikita.kuchma.02@gmail.com")} >
            <Image src="/envelope-solid.svg" alt="envelope-solid" className="h-6 w-6" width={24} height={24} />
            nikita.kuchma.02@gmail.com
          </p>
          <div className="text-neutral-400 flex items-center gap-2 mt-2 mb-4 md:mt-4 md:mb-8">
            <a href="https://www.artstation.com/nikitakuchma" className='flex justify-center items-center'><Image src="/artstation-brands.svg" className = "h-6 w-6 pointer transition-all duration-300 hover:scale-110"alt="artstation" width={24} height={24}  /> </a>
            <a href="https://www.linkedin.com/in/nikita-kuchma" className='flex justify-center items-center'><Image src="/linkedin-brands.svg" className = "h-6 w-6 pointer transition-all duration-300 hover:scale-110"alt="linkedin" width={24} height={24}  /> </a>
          </div>
          <div className="h-40 md:h-full">
            <Map/>
          </div>
      </div>
      <form 
        action="https://formspree.io/f/xkgzgqkq"
        method="POST"
        className="flex flex-col gap-2 w-full pb-8 md:w-1/2 md:pb-0">
        <Input
          type="email"
          name="email"
          placeholder="email"
          className="rounded-none text-neutral-300"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Textarea
          name="message"
          placeholder="your message"
          className="rounded-none resize-none h-40 md:h-90 text-neutral-300"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <Button type="submit" variant={"secondary"}  className="rounded-none">Send</Button>
      </form>
    </main>
  );
}
