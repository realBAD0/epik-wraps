export const site = {
  name: "EPIK WRAPS",
  address: "36 Enterprise Way, Cape Town, 7441, South Africa",
  phone: "+27 75 480 5402",
  phoneLink: "+27754805402",
  email: "epik@wraps.infor",
  facebook: "https://www.facebook.com/share/1ET5Dq665R/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/daviekachikwanje?lqvp=bTZ1ZHU5bzJ0d3U3",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.phoneLink.replace("+", "")}?text=${encodeURIComponent(message)}`;
}
