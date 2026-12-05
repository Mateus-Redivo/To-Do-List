import type { LucideIcon } from 'lucide-react-native'
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native'
import { colors, radius, spacing } from '../../styles/theme'

const variants = {
  primary: { background: colors.primary, foreground: colors.surface },
  secondary: { background: colors.graySoft, foreground: colors.text },
  edit: { background: colors.blueSoft, foreground: colors.blue },
  success: { background: colors.greenSoft, foreground: colors.green },
  warning: { background: colors.amberSoft, foreground: colors.amber },
  danger: { background: colors.redSoft, foreground: colors.red },
}

interface ButtonProps {
  icon: LucideIcon
  /** Texto lido pelo leitor de tela; também é exibido, a menos que iconOnly seja true. */
  label: string
  onPress: () => void
  variant?: keyof typeof variants
  iconOnly?: boolean
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

export function Button({
  icon: Icon,
  label,
  onPress,
  variant = 'primary',
  iconOnly = false,
  disabled = false,
  style,
}: ButtonProps) {
  const { background, foreground } = variants[variant]

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <Icon size={18} color={foreground} />
      {!iconOnly && <Text style={[styles.text, { color: foreground }]}>{label}</Text>}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  text: { fontSize: 15, fontWeight: '600' },
})
