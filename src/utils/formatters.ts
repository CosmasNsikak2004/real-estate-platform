export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-US').format(num);
};

export const calculateMortgage = (
  principal: number,
  rate: number,
  years: number,
  downPayment: number = 0
): {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  loanAmount: number;
} => {
  const loanAmount = principal - downPayment;
  const monthlyRate = rate / 100 / 12;
  const numberOfPayments = years * 12;
  
  const monthlyPayment = loanAmount * 
    (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
  const totalPayment = monthlyPayment * numberOfPayments;
  const totalInterest = totalPayment - loanAmount;
  
  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    loanAmount
  };
};