import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';

const ForgotPasswordScreen = ({ navigation }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  // Função para validar se as senhas coincidem e os campos estão preenchidos
  const validatePasswords = (newPass, confirmPass) => {
    // AQUI ESTÁ A CORREÇÃO: o botão só fica habilitado se os campos estiverem preenchidos E as senhas forem iguais
    setIsButtonDisabled(!(newPass.length > 0 && confirmPass.length > 0 && newPass === confirmPass));
  };

  const handleResetPassword = () => {
    Alert.alert('Senha redefinida com sucesso!');
    navigation.goBack(); // Volta para a tela anterior
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Redefinir a Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Nova Senha"
          placeholderTextColor="#999"
          secureTextEntry={true}
          value={newPassword}
          onChangeText={(text) => {
            setNewPassword(text);
            validatePasswords(text, confirmPassword);
          }}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirmar Senha"
          placeholderTextColor="#999"
          secureTextEntry={true}
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            validatePasswords(newPassword, text);
          }}
        />
        <Button
          title="SALVAR"
          onPress={handleResetPassword}
          disabled={isButtonDisabled}
          color="#3498db"
        />
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Voltar para o Login</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  card: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    height: 48,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
  },
  link: {
    color: '#3498db',
    textDecorationLine: 'underline',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default ForgotPasswordScreen;
