import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProductDetailScreen({ route }) {
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.imageWrap}>
          <Image
            source={{ uri: item.image }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>₹ {item.price}</Text>

        <Text style={styles.subtitle}>Description</Text>
        <Text style={styles.description}>{item.description}</Text>

        <Text style={styles.subtitle}>Rating</Text>
        <Text style={styles.description}>
          {item.rating?.rate} / 5 ({item.rating?.count} reviews)
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  safe: { flex: 1, backgroundColor: '#fff' },
  imageWrap: {
    height: 260,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  image: { width: '80%', height: '80%' },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  price: {
    fontSize: 18,
    color: '#059669',
    fontWeight: '800',
    marginBottom: 12,
  },
  subtitle: { marginTop: 12, fontWeight: '700' },
  description: { color: '#374151', marginTop: 6, lineHeight: 20 },
});
