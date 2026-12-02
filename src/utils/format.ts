export const formatPrice = (n: number) => '₹' + n.toLocaleString('en-IN')
export const initials = (s: string) => s.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
export const isContact = (s: string) => /\S+@\S+\.\S+/.test(s) || s.replace(/\D/g, '').length >= 10
