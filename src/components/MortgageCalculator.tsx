import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, Percent, Calendar, TrendingUp } from 'lucide-react';
import { calculateMortgage, formatPrice, formatNumber } from '../utils/formatters';

export const MortgageCalculator: React.FC = () => {
  const [homePrice, setHomePrice] = useState<number>(650000);
  const [downPayment, setDownPayment] = useState<number>(130000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    const calculated = calculateMortgage(homePrice, interestRate, loanTerm, downPayment);
    setResults(calculated);
  }, [homePrice, downPayment, interestRate, loanTerm]);

  const downPaymentPercentage = homePrice > 0 ? (downPayment / homePrice) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <Calculator className="inline h-10 w-10 mr-3 text-blue-600" />
            Mortgage Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Calculate your monthly mortgage payments and see how different factors affect your loan
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Loan Details</h2>
            
            <div className="space-y-6">
              {/* Home Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="inline h-4 w-4 mr-1" />
                  Home Price
                </label>
                <input
                  type="number"
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-lg"
                  placeholder="650000"
                />
              </div>

              {/* Down Payment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TrendingUp className="inline h-4 w-4 mr-1" />
                  Down Payment
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="130000"
                  />
                  <div className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg flex items-center">
                    <span className="text-gray-700">{downPaymentPercentage.toFixed(1)}%</span>
                  </div>
                </div>
              </div>

              {/* Interest Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Percent className="inline h-4 w-4 mr-1" />
                  Interest Rate (Annual)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="6.5"
                />
              </div>

              {/* Loan Term */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Loan Term (Years)
                </label>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={15}>15 years</option>
                  <option value={20}>20 years</option>
                  <option value={25}>25 years</option>
                  <option value={30}>30 years</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Monthly Payment Breakdown</h2>
            
            {results && (
              <div className="space-y-6">
                {/* Monthly Payment */}
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Monthly Payment</h3>
                  <div className="text-4xl font-bold text-blue-600">
                    {formatPrice(results.monthlyPayment)}
                  </div>
                </div>

                {/* Loan Details */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Loan Amount</div>
                    <div className="text-xl font-semibold text-gray-900">
                      {formatPrice(results.loanAmount)}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Total Interest</div>
                    <div className="text-xl font-semibold text-gray-900">
                      {formatPrice(results.totalInterest)}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">Total Payment</div>
                    <div className="text-xl font-semibold text-gray-900">
                      {formatPrice(results.totalPayment)}
                    </div>
                  </div>
                </div>

                {/* Payment Breakdown Chart */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Principal</span>
                      <span className="font-medium">{formatPrice(results.loanAmount)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${(results.loanAmount / results.totalPayment) * 100}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Interest</span>
                      <span className="font-medium">{formatPrice(results.totalInterest)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${(results.totalInterest / results.totalPayment) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mortgage Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Down Payment</h3>
              <p className="text-blue-800 text-sm">
                A larger down payment reduces your monthly payment and may eliminate PMI requirements.
              </p>
            </div>
            <div className="p-6 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">Interest Rate</h3>
              <p className="text-green-800 text-sm">
                Even a small difference in interest rate can save you thousands over the life of the loan.
              </p>
            </div>
            <div className="p-6 bg-purple-50 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-2">Loan Term</h3>
              <p className="text-purple-800 text-sm">
                Shorter terms mean higher monthly payments but significantly less interest paid overall.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};