import { Inter } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });

import {Lusitana, Roboto, Poppins, Lato, Montserrat, Open_Sans } from 'next/font/google'

export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
})
// Ejemplo con Roboto
export const roboto = Roboto({  
  subsets: ['latin'],
  weight: ['900', '900'], // puedes elegir grosores
})

// Ejemplo con Poppins
export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '500', '700'],
})

// Ejemplo con Lato
export const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '900'],
})