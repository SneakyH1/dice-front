import React, { useState, useEffect } from 'react';
import { PiggyBank, Plus, Minus, TrendingUp, AlertCircle } from 'lucide-react';

const SavingsPage = () => {
  const [balance, setBalance] = useState(0);
  const [goal, setGoal] = useState(5000);
  const [loading, setLoading] = useState(true);

  // Simulate API fetch
  useEffect(() => {
    setTimeout(() => {
      setBalance(2345.67);
      setLoading(false);
    }, 800);
  }, []);

  const progress = goal > 0 ? (balance / goal) * 100 : 0;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <PiggyBank className="w-8 h-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-900">Savings</h1>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : (
        <>
          {/* Balance Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Savings</p>
                <p className="text-4xl font-bold text-gray-900 mt-1">${balance.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-600">Goal</p>
                <p className="text-2xl font-semibold text-indigo-600">${goal.toFixed(2)}</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-indigo-600">{progress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition shadow-sm">
                <Plus className="w-5 h-5" />
                Add Money
              </button>
              <button className="flex items-center justify-center gap-2 border border-indigo-600 text-indigo-600 py-3 rounded-xl font-medium hover:bg-indigo-50 transition">
                <Minus className="w-5 h-5" />
                Withdraw
              </button>
            </div>
          </div>

          {/* Interest Info */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-indigo-900">3.5% APY Earned</p>
                <p className="text-xs text-indigo-700">Interest compounds monthly</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SavingsPage;