import { useState } from "react";
import {
  Image,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile() {
  const [visible, setVisible] = useState(false);

  const openLink = (url: string) => {
    Linking.openURL(url).catch((err) =>
      console.error("Erro ao abrir link:", err),
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/profile-pic.png")}
        style={styles.profileImage}
      />

      <Text style={styles.name}>Marcela Dias</Text>

      <Text style={styles.greeting}>Olá, me chamo Marcela Dias.</Text>

      <Text style={styles.bio}>
        Estudante de Sistemas para Internet na Universidade Católica de
        Pernambuco (UNICAP), com vivência no ecossistema do Porto Digital. Tenho
        experiência em desenvolvimento de interfaces com Java, TypeScript,
        React, Next e Node.js, além de contato com bancos de dados relacionais
        como SQL Server, Postgres e MySQL e modelagem de dados.
      </Text>

      <TouchableOpacity
        style={styles.contactButton}
        activeOpacity={0.8}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.contactButtonText}>Meios de Contato</Text>
      </TouchableOpacity>

      <Modal
        transparent
        visible={visible}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Meios de Contato</Text>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => openLink("https://github.com/M-msdias")}
            >
              <Text style={styles.socialButtonText}>GitHub</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() =>
                openLink("https://www.linkedin.com/in/marcela-dias-70b61b325/")
              }
            >
              <Text style={styles.socialButtonText}>LinkedIn</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.socialButton, styles.closeButton]}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f8f9fc",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    alignSelf: "center",
    borderWidth: 3,
    borderColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a2e",
    textAlign: "center",
    marginBottom: 6,
  },
  greeting: {
    fontSize: 15,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 16,
  },
  bio: {
    fontSize: 15,
    lineHeight: 24,
    color: "#4b5563",
    textAlign: "justify",
    marginBottom: 32,
  },
  contactButton: {
    backgroundColor: "#6366f1",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  contactButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.60)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 28,
    width: "100%",
    maxWidth: 360,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 28,
    letterSpacing: -0.3,
  },
  socialButton: {
    width: "100%",
    backgroundColor: "#f8fafc",
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
  },
  socialButtonText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1e40af",
  },
  closeButton: {
    backgroundColor: "#dc2626",
    borderWidth: 0,
    marginTop: 12,
  },
  closeButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "600",
  },
});
