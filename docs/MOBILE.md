# Mobile

Expo SDK 58, React Native 0.88 e ícones Lucide.

## Rodar

```bash
npm install
cp .env.example .env     # ajuste EXPO_PUBLIC_API_URL
npm start
```

Depois de mudar o `.env`, reinicie com `npx expo start --clear`.

## Qual endereço usar

| Onde o app roda | `EXPO_PUBLIC_API_URL` |
|-----------------|-----------------------|
| Emulador Android | `http://10.0.2.2:8080` |
| Simulador iOS ou navegador (`npm run web`) | `http://localhost:8080` |
| Celular físico | `http://IP_DO_COMPUTADOR:8080` |

No celular físico, computador e aparelho precisam estar na mesma rede, e o firewall deve permitir a
porta 8080.

> O Expo Go precisa suportar o SDK do projeto. Confira a versão disponível na loja antes da aula; se
> não for compatível, use um emulador ou um *development build*.

## Estrutura

```text
App.tsx
src/
  config.ts              endereço da API
  types/task.ts          igual à web
  services/taskApi.ts    igual à web, muda só o endereço
  hooks/useTasks.ts      quase igual à web, com refresh()
  components/            ui/Button, TaskForm, TaskList, TaskItem, TaskHeader, ErrorMessage
  styles/theme.ts        cores e espaçamentos
```

## Web x mobile

| Web | React Native |
|-----|--------------|
| `div`, `p` | `View`, `Text` |
| `input` | `TextInput` |
| `button` | `Pressable` |
| `ul` + `map` | `FlatList` |
| classes Tailwind | `StyleSheet` |
| `lucide-react` | `lucide-react-native` |
| `window.confirm` | `Alert.alert` |
