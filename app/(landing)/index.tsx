import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const bannerImages = [
  require('../../assets/images/react-logo.png'),
  require('../../assets/images/partial-react-logo.png'),
  require('../../assets/images/adaptive-icon.png'),
];

const products = [
  { id: 1, name: 'Product 1', image: require('../../assets/images/react-logo@2x.png') },
  { id: 2, name: 'Product 2', image: require('../../assets/images/react-logo@3x.png') },
  { id: 3, name: 'Product 3', image: require('../../assets/images/splash-icon.png') },
];

const testimonials = [
  { id: 1, name: 'John Doe', text: 'Great products and fast delivery!' },
  { id: 2, name: 'Jane Smith', text: 'Excellent customer service.' },
];

export default function LandingPage() {
  return (
    <ScrollView style={styles.container}>
      {/* Banner */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.bannerContainer}>
        {bannerImages.map((img, idx) => (
          <Image key={idx} source={img} style={styles.bannerImage} />
        ))}
      </ScrollView>

      {/* Products */}
      <Text style={styles.sectionTitle}>Our Products</Text>
      <View style={styles.productsContainer}>
        {products.map(product => (
          <View key={product.id} style={styles.productCard}>
            <Image source={product.image} style={styles.productImage} />
            <Text>{product.name}</Text>
          </View>
        ))}
      </View>

      {/* Request Form */}
      <Text style={styles.sectionTitle}>Request a Product</Text>
      <View style={styles.formContainer}>
        <Text>Name:</Text>
        <View style={styles.input} />
        <Text>Email:</Text>
        <View style={styles.input} />
        <Text>Product Details:</Text>
        <View style={[styles.input, { height: 60 }]} />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      {/* Testimonials */}
      <Text style={styles.sectionTitle}>Testimonials</Text>
      {testimonials.map(t => (
        <View key={t.id} style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>&quot;{t.text}&quot;</Text>
          <Text style={styles.testimonialName}>- {t.name}</Text>
        </View>
      ))}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>About Company</Text>
        <Text style={styles.footerText}>We are a leading ecommerce company providing quality products worldwide.</Text>
        <View style={styles.socials}>
          <Text>Follow us: </Text>
          <Text>🌐</Text>
          <Text>🐦</Text>
          <Text>📘</Text>
        </View>
        <Text style={styles.footerText}>© 2025 Ecom Inc.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  bannerContainer: { height: 180, marginVertical: 10 },
  bannerImage: { width: 320, height: 180, marginRight: 10, borderRadius: 10 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 12, marginLeft: 10 },
  productsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' },
  productCard: { width: 120, alignItems: 'center', margin: 8, backgroundColor: '#f5f5f5', borderRadius: 8, padding: 8 },
  productImage: { width: 80, height: 80, marginBottom: 6 },
  formContainer: { margin: 12, backgroundColor: '#f9f9f9', borderRadius: 8, padding: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc', borderRadius: 6, marginVertical: 6, height: 36 },
  button: { backgroundColor: '#007bff', borderRadius: 6, padding: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  testimonialCard: { backgroundColor: '#e6f7ff', margin: 10, borderRadius: 8, padding: 10 },
  testimonialText: { fontStyle: 'italic' },
  testimonialName: { textAlign: 'right', marginTop: 4, fontWeight: 'bold' },
  footer: { backgroundColor: '#222', padding: 18, marginTop: 20 },
  footerTitle: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  footerText: { color: '#ccc', marginTop: 6 },
  socials: { flexDirection: 'row', marginTop: 8, alignItems: 'center' },
});
