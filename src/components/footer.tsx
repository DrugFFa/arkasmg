import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import { TikTokIcon } from "./icons";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-secondary text-secondary-foreground pt-12 pb-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-6">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold font-headline text-primary">Bimbel Arka Semarang</h3>
          <p className="text-muted-foreground">
            Alamat: Jl. Gajahmada No.123, Miroto, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah 50134
          </p>
          <div className="w-full h-48 bg-muted rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.208750875107!2d110.41320431525997!3d-6.984717994958156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708b5c90a3a493%3A0x6a2c3a5e8c15a77!2sJl.%20Gajahmada%20No.123%2C%20Miroto%2C%20Kec.%20Semarang%20Tengah%2C%20Kota%20Semarang%2C%20Jawa%20Tengah%2050134!5e0!3m2!1sen!2sid!4v1678886543210!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Bimbel Arka Semarang"
            ></iframe>
          </div>
        </div>
        <div className="space-y-4 md:pl-8">
          <h3 className="text-xl font-bold font-headline">Kontak Kami</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>Telepon: <a href="tel:+6281234567890" className="hover:text-primary transition-colors">+62 812-3456-7890</a></li>
            <li>Email: <a href="mailto:info@bimbelarka.com" className="hover:text-primary transition-colors">info@bimbelarka.com</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold font-headline">Ikuti Kami</h3>
          <div className="flex gap-4">
            <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-6 w-6" />
            </Link>
            <Link href="#" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors">
              <TikTokIcon className="h-6 w-6" />
            </Link>
            <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
              <Youtube className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-8 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Bimbel Arka Semarang. All rights reserved.</p>
      </div>
    </footer>
  );
}
