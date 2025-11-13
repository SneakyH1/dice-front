import React, { useState, useEffect } from 'react';
import { Users, Search, Plus, ArrowRight } from 'lucide-react';
import { searchUsers } from '../services/apiClient';

const ContactsPage = ({ contacts = [], quickContacts = [], setCurrentPage }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Merge saved + suggested contacts
  const allContacts = [...contacts];
  const suggestedContacts = quickContacts.filter(c => !contacts.some(sc => sc.id === c.id));

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const results = await searchUsers(searchQuery.trim());
      setSearchResults(results.filter(r => !allContacts.some(c => c.id === r.id)).slice(0, 5));
    } catch (err) {
      setError('Failed to search users');
    } finally {
      setLoading(false);
    }
  };

  const goToTransfer = (contactId, contactName) => {
    // Optional: You could pass via URL or context
    // For now: just go to transfer and pre-fill later
    setCurrentPage('transfer');
    // We'll enhance TransferPage later to accept pre-filled recipient
  };

  const ContactItem = ({ contact, isSuggested = false }) => (
    <div
      onClick={() => goToTransfer(contact.id, contact.name)}
      className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
    >
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 ${contact.color || 'bg-indigo-500'} rounded-full flex items-center justify-center text-white font-bold`}>
          {contact.avatar}
        </div>
        <div>
          <p className="font-medium text-gray-900">{contact.name}</p>
          <p className="text-xs text-gray-500">{contact.account || contact.username}</p>
          {isSuggested && <span className="text-xs text-indigo-600 font-medium">Suggested</span>}
        </div>
      </div>
      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" />
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Users className="w-8 h-8 text-indigo-600" />
        <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search by name or username..."
            className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <button
            onClick={handleSearch}
            disabled={loading || !searchQuery.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-5 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </div>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Search Results</h3>
          <div className="space-y-3">
            {searchResults.map(user => (
              <ContactItem
                key={user.id}
                contact={{
                  id: user.id,
                  name: user.full_name || user.username,
                  account: user.username,
                  avatar: (user.full_name || user.username)[0].toUpperCase(),
                  color: 'bg-gradient-to-br from-indigo-500 to-purple-600'
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Suggested Contacts */}
      {suggestedContacts.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Suggested for You</h3>
          <div className="space-y-3">
            {suggestedContacts.map(contact => (
              <ContactItem key={contact.id} contact={contact} isSuggested />
            ))}
          </div>
        </div>
      )}

      {/* Saved Contacts */}
      {allContacts.length > 0 ? (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Contacts</h3>
          <div className="space-y-3">
            {allContacts.map(contact => (
              <ContactItem key={contact.id} contact={contact} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <Users className="w-16 h-16 mx-auto mb-3 text-gray-300" />
          <p>No contacts yet. Search to add!</p>
        </div>
      )}
    </div>
  );
};

export default ContactsPage;