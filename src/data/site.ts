export const site = {
  name: 'Eliasmal Rodríguez',
  github: 'https://github.com/Eliasmalx',
  linkedin: 'https://www.linkedin.com/in/eliasmal/',
  cv: '/CV_Eliasmal_Rodriguez_FullStack.pdf',
  available: true,
  email: 'eliasmal0228@gmail.com',
  location: 'Ourense, Galicia',
  whatsapp: '34624925374' as string | null,
};

export function whatsappContact(number: string | null) {
  const whatsappMessage = encodeURIComponent(
    'Hola, Eliasmal. He visto tus servicios y me gustaría conocer qué soluciones podrías ofrecer para mi negocio.',
  );
  return number ? `https://wa.me/${number}?text=${whatsappMessage}` : null;
}
