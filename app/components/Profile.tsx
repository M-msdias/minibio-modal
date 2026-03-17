import { Image, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={{ padding: 20 }}>
      <Image
        source={require("../../assets/images/profile-pic.png")}
        style={{
          width: 110,
          height: 110,
          borderRadius: 55,
          marginBottom: 12,
        }}
      />

      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 4 }}>
        Marcela Dias
      </Text>

      <Text style={{ fontSize: 14, marginBottom: 10 }}>
        Olá, me chamo Marcela Dias.
      </Text>

      <Text style={{ fontSize: 14, lineHeight: 20 }}>
        Estudante de Sistemas para Internet na Universidade Católica de
        Pernambuco (UNICAP), com vivência no ecossistema do Porto Digital. Tenho
        experiência em desenvolvimento de interfaces com Java, TypeScript,
        React, Next e Node.js, além de contato com bancos de dados relacionais
        como SQL Server, Postgres e MySQL e modelagem de dados.
      </Text>
    </View>
  );
}
