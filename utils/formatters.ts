export const formatCPF = (text: string): string => {
  const cleaned = text.replace(/\D/g, "");

  let formatted = cleaned;
  if (cleaned.length > 3) {
    formatted = cleaned.substring(0, 3) + "." + cleaned.substring(3);
  }
  if (cleaned.length > 6) {
    formatted = formatted.substring(0, 7) + "." + formatted.substring(7);
  }
  if (cleaned.length > 9) {
    formatted = formatted.substring(0, 11) + "-" + formatted.substring(11);
  }

  // Limita a 14 caracteres (incluindo pontos e hífen)
  if (formatted.length > 14) {
    formatted = formatted.substring(0, 14);
  }

  return formatted;
};

export const formatDate = (text: string): string => {
  const cleaned = text.replace(/\D/g, "");

  let formatted = cleaned;
  if (cleaned.length > 2) {
    formatted = cleaned.substring(0, 2) + "/" + cleaned.substring(2);
  }
  if (cleaned.length > 4) {
    formatted = formatted.substring(0, 5) + "/" + formatted.substring(5);
  }

  if (formatted.length > 10) {
    formatted = formatted.substring(0, 10);
  }

  return formatted;
};

export const validateCPF = (cpf: string): boolean => {
  const cleaned = cpf.replace(/\D/g, "");
  
  if (cleaned.length !== 11) return false;
  
  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cleaned)) return false;
  
  // Validação do primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleaned.charAt(9))) return false;
  
  // Validação do segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleaned.charAt(10))) return false;
  
  return true;
};

export const validateDate = (date: string): boolean => {
  const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
  if (!dateRegex.test(date)) return false;
  
  const [day, month, year] = date.split('/').map(Number);
  const dateObj = new Date(year, month - 1, day);
  
  return dateObj.getDate() === day &&
         dateObj.getMonth() === month - 1 &&
         dateObj.getFullYear() === year &&
         dateObj <= new Date();
}; 