import React, { useState } from 'react';
import { SafeAreaView, View, Text, StatusBar } from 'react-native';
import BottomNav from './src/components/BottomNav';
import QuoteForm from './src/components/QuoteForm';
import QuoteList from './src/components/QuoteList';
import ClientForm from './src/components/ClientForm';
import ClientList from './src/components/ClientList';
import SettingsScreen from './src/components/SettingsScreen';
import { defaultRates } from './src/quoteCalculator';

export default function App() {
  const [screen, setScreen] = useState('dashboard');
  const [quotes, setQuotes] = useState([]);
  const [clients, setClients] = useState([]);
  const [rates, setRates] = useState(defaultRates);

  const addQuote = (quote) => {
    setQuotes((prev) => [
      {
        ...quote,
        id: prev.length + 1,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
    setScreen('dashboard');
  };

  const addClient = (client) => {
    setClients((prev) => [
      {
        ...client,
        id: prev.length + 1
      },
      ...prev
    ]);
  };

  let body = null;
  if (screen === 'dashboard') {
    body = <QuoteList quotes={quotes} />;
  } else if (screen === 'newQuote') {
    body = <QuoteForm onSubmit={addQuote} />;
  } else if (screen === 'clients') {
    body = (
      <View style={{ flex: 1 }}>
        <ClientList clients={clients} />
        <ClientForm onSubmit={addClient} />
      </View>
    );
  } else if (screen === 'settings') {
    body = (
      <SettingsScreen
        rates={rates}
        onChangeRates={(newRates) => setRates(newRates)}
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar />
      <View style={{ flex: 1 }}>
        <View
          style={{
            padding: 12,
            borderBottomWidth: 1,
            borderColor: '#ddd'
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '700' }}>
            Clearview Quoter
          </Text>
          <Text style={{ fontSize: 12, color: '#666' }}>
            Fast quotes for window & property cleaning
          </Text>
        </View>

        <View style={{ flex: 1 }}>{body}</View>

        <BottomNav current={screen} onChange={setScreen} />
      </View>
    </SafeAreaView>
  );
}
