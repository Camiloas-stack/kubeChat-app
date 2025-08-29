import { useFonts } from 'expo-font';
import { Slot } from "expo-router";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Pixel': require('../assets/fonts/FuentePixelada.ttf'), // Reemplaza con el nombre real de tu fuente
  });
  return <Slot />;
}
