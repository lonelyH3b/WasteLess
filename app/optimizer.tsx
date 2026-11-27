import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { optimizeCuts, type OptimizationResult } from '../src/utils/cutting';

interface CutRow {
  length: string;
  quantity: string;
}

export default function OptimizerScreen() {
  const [stockLength, setStockLength] = useState('2400');
  const [kerf, setKerf] = useState('3');
  const [cuts, setCuts] = useState<CutRow[]>([{ length: '600', quantity: '4' }]);
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateCut = (index: number, field: keyof CutRow, value: string) => {
    setCuts((prev) => prev.map((c, i) => (i === index ? { ...c, [field]: value } : c)));
  };

  const addCut = () => setCuts((prev) => [...prev, { length: '', quantity: '1' }]);
  const removeCut = (index: number) =>
    setCuts((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev));

  const handleOptimize = () => {
    setError(null);
    setResult(null);

    const stock = Number(stockLength);
    const blade = Number(kerf);
    if (!Number.isFinite(stock) || stock <= 0) {
      setError('Stock length must be a positive number.');
      return;
    }
    if (!Number.isFinite(blade) || blade < 0) {
      setError('Blade kerf must be zero or positive.');
      return;
    }

    const parsed = cuts.map((c) => ({ length: Number(c.length), quantity: Number(c.quantity) }));
    if (parsed.some((c) => !Number.isFinite(c.length) || c.length <= 0)) {
      setError('All cut lengths must be positive numbers.');
      return;
    }
    if (parsed.some((c) => !Number.isInteger(c.quantity) || c.quantity <= 0)) {
      setError('All quantities must be positive whole numbers.');
      return;
    }

    const res = optimizeCuts(stock, blade, parsed);
    if (res.unplaced.length > 0) {
      setError(`Some cuts are longer than the stock length: ${res.unplaced.join(', ')}`);
    }
    setResult(res);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cut Optimizer</Text>
      <Text style={styles.subtitle}>
        Pack required cuts into the fewest stocks, minimizing waste.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Stock length</Text>
        <TextInput
          style={styles.input}
          value={stockLength}
          onChangeText={setStockLength}
          keyboardType="numeric"
          placeholder="e.g. 2400"
        />

        <Text style={styles.label}>Blade kerf (waste per cut)</Text>
        <TextInput
          style={styles.input}
          value={kerf}
          onChangeText={setKerf}
          keyboardType="numeric"
          placeholder="e.g. 3"
        />
      </View>

      <Text style={styles.sectionTitle}>Required cuts</Text>
      {cuts.map((cut, index) => (
        <View key={index} style={styles.cutRow}>
          <View style={styles.cutField}>
            <Text style={styles.smallLabel}>Length</Text>
            <TextInput
              style={styles.input}
              value={cut.length}
              onChangeText={(v) => updateCut(index, 'length', v)}
              keyboardType="numeric"
              placeholder="length"
            />
          </View>
          <View style={styles.cutField}>
            <Text style={styles.smallLabel}>Qty</Text>
            <TextInput
              style={styles.input}
              value={cut.quantity}
              onChangeText={(v) => updateCut(index, 'quantity', v)}
              keyboardType="numeric"
              placeholder="qty"
            />
          </View>
          <Pressable style={styles.removeButton} onPress={() => removeCut(index)}>
            <Text style={styles.removeText}>×</Text>
          </Pressable>
        </View>
      ))}

      <Pressable style={styles.secondaryButton} onPress={addCut}>
        <Text style={styles.secondaryButtonText}>+ Add cut</Text>
      </Pressable>

      <Pressable style={styles.primaryButton} onPress={handleOptimize}>
        <Text style={styles.primaryButtonText}>Optimize</Text>
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {result ? (
        <View style={styles.results}>
          <Text style={styles.sectionTitle}>Results</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{result.stocks.length}</Text>
              <Text style={styles.summaryLabel}>Stocks used</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{result.totalWaste}</Text>
              <Text style={styles.summaryLabel}>Total waste</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {result.stockLength > 0
                  ? `${Math.round((result.totalWaste / (result.stockLength * result.stocks.length)) * 100)}%`
                  : '0%'}
              </Text>
              <Text style={styles.summaryLabel}>Waste %</Text>
            </View>
          </View>

          {result.stocks.map((stock, index) => (
            <View key={index} style={styles.stockCard}>
              <Text style={styles.stockTitle}>
                Stock {index + 1} — {stock.cuts.join(' + ')} (waste {stock.waste})
              </Text>
              <View style={styles.bar}>
                {stock.cuts.map((cut, ci) => (
                  <View
                    key={ci}
                    style={[
                      styles.barSegment,
                      {
                        flex: cut,
                        backgroundColor: ci % 2 === 0 ? '#4A90D9' : '#7BB3E8',
                      },
                    ]}
                  >
                    <Text style={styles.barText}>{cut}</Text>
                  </View>
                ))}
                {stock.waste > 0 ? (
                  <View style={[styles.barSegment, { flex: stock.waste, backgroundColor: '#E0E0E0' }]}>
                    <Text style={styles.barText}>{stock.waste}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { marginTop: 6, fontSize: 14, color: '#555' },
  card: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
  },
  label: { fontSize: 14, fontWeight: '600', marginTop: 8 },
  smallLabel: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginTop: 4,
    backgroundColor: '#FFF',
  },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 8 },
  cutRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 8 },
  cutField: { flex: 1 },
  removeButton: {
    width: 36,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEE',
    borderRadius: 8,
  },
  removeText: { fontSize: 22, color: '#666', lineHeight: 24 },
  secondaryButton: {
    marginTop: 8,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F4C430',
  },
  secondaryButtonText: { fontSize: 14, fontWeight: '600' },
  primaryButton: {
    marginTop: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#F4C430',
  },
  primaryButtonText: { fontSize: 16, fontWeight: '700' },
  error: { marginTop: 12, color: '#C0392B', fontSize: 14 },
  results: { marginTop: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  summaryItem: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
  },
  summaryValue: { fontSize: 20, fontWeight: '700' },
  summaryLabel: { fontSize: 12, color: '#555', marginTop: 4 },
  stockCard: { marginTop: 12, padding: 12, borderRadius: 10, backgroundColor: '#F7F7F7' },
  stockTitle: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  bar: { flexDirection: 'row', height: 32, borderRadius: 6, overflow: 'hidden' },
  barSegment: { alignItems: 'center', justifyContent: 'center' },
  barText: { fontSize: 11, color: '#FFF', fontWeight: '600' },
});
