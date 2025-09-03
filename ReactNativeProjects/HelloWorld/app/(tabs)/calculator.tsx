// ===================
// WEEK 2: Fundamentals
// ===================
// Enhanced Calculator Implementation - Tugas 2
// Nama: Muchlis Wahyu Saputra
// NIM: 10231054

import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function CalculatorScreen() {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);
  const [memory, setMemory] = useState<number>(0);
  const [history, setHistory] = useState<string[]>([]);

  const clearAll = () => {
    setDisplayValue('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
    setHistory([]);
  };

  const inputDigit = (digit: number) => {
    if (waitingForOperand) {
      setDisplayValue(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? String(digit) : displayValue + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplayValue('0.');
      setWaitingForOperand(false);
    } else if (displayValue.indexOf('.') === -1) {
      setDisplayValue(displayValue + '.');
    }
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      
      setDisplayValue(String(newValue));
      setPreviousValue(newValue);
      
      // Add to history
      const historyEntry = `${currentValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`;
      setHistory(prev => [...prev.slice(-2), historyEntry]); // Keep last 3 entries
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+': return firstValue + secondValue;
      case '-': return firstValue - secondValue;
      case '×': return firstValue * secondValue;
      case '÷': return firstValue / secondValue;
      case '%': return firstValue % secondValue;
      default: return secondValue;
    }
  };

  const getOperationSymbol = (op: string): string => {
    switch (op) {
      case '+': return '+';
      case '-': return '-';
      case '×': return '×';
      case '÷': return '÷';
      case '%': return '%';
      default: return '';
    }
  };

  const toggleSign = () => {
    const newValue = parseFloat(displayValue) * -1;
    setDisplayValue(String(newValue));
  };

  const percentage = () => {
    const currentValue = parseFloat(displayValue);
    const newValue = currentValue / 100;
    setDisplayValue(String(newValue));
  };

  // Memory functions
  const memoryRecall = () => setDisplayValue(String(memory));
  const memoryAdd = () => setMemory(memory + parseFloat(displayValue));
  const memorySubtract = () => setMemory(memory - parseFloat(displayValue));
  const memoryClear = () => setMemory(0);

  const backspace = () => {
    if (displayValue.length > 1) {
      setDisplayValue(displayValue.slice(0, -1));
    } else {
      setDisplayValue('0');
    }
  };

  const equals = () => {
    const inputValue = parseFloat(displayValue);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplayValue(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const formatDisplayValue = (value: string): string => {
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    
    // Auto-resize text based on length
    if (value.length > 10) {
      return num.toExponential(2);
    }
    return value;
  };

  const renderButton = (text: string, onPress: () => void, style: any[] = [], textStyle: any[] = []) => (
    <TouchableOpacity
      style={[styles.button, ...style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.buttonText, ...textStyle]}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.calculator}>
        {/* History Display */}
        <View style={styles.historyContainer}>
          {history.map((entry, index) => (
            <Text key={index} style={styles.historyText} numberOfLines={1}>
              {entry}
            </Text>
          ))}
        </View>

        {/* Main Display */}
        <View style={styles.display}>
          <Text style={styles.operationText}>
            {previousValue !== null && operation ? `${previousValue} ${getOperationSymbol(operation)}` : ''}
          </Text>
          <Text style={styles.displayText}>
            {formatDisplayValue(displayValue)}
          </Text>
        </View>

        {/* Memory Display */}
        <View style={styles.memoryDisplay}>
          <Text style={styles.memoryText}>
            {memory !== 0 ? `M: ${memory}` : ''}
          </Text>
        </View>

        {/* Button Container */}
        <View style={styles.buttonContainer}>
          {/* Row 1 - Memory Functions */}
          <View style={styles.buttonRow}>
            {renderButton('MC', memoryClear, [styles.memoryButton], [styles.memoryText])}
            {renderButton('MR', memoryRecall, [styles.memoryButton], [styles.memoryText])}
            {renderButton('M+', memoryAdd, [styles.memoryButton], [styles.memoryText])}
            {renderButton('M-', memorySubtract, [styles.memoryButton], [styles.memoryText])}
          </View>

          {/* Row 2 - Clear and Operations */}
          <View style={styles.buttonRow}>
            {renderButton('C', clearAll, [styles.clearButton], [styles.clearText])}
            {renderButton('⌫', backspace, [styles.clearButton], [styles.clearText])}
            {renderButton('±', toggleSign, [styles.operatorButton], [styles.operatorText])}
            {renderButton('÷', () => performOperation('÷'), [styles.operatorButton], [styles.operatorText])}
          </View>

          {/* Row 3 */}
          <View style={styles.buttonRow}>
            {renderButton('7', () => inputDigit(7))}
            {renderButton('8', () => inputDigit(8))}
            {renderButton('9', () => inputDigit(9))}
            {renderButton('×', () => performOperation('×'), [styles.operatorButton], [styles.operatorText])}
          </View>

          {/* Row 4 */}
          <View style={styles.buttonRow}>
            {renderButton('4', () => inputDigit(4))}
            {renderButton('5', () => inputDigit(5))}
            {renderButton('6', () => inputDigit(6))}
            {renderButton('-', () => performOperation('-'), [styles.operatorButton], [styles.operatorText])}
          </View>

          {/* Row 5 */}
          <View style={styles.buttonRow}>
            {renderButton('1', () => inputDigit(1))}
            {renderButton('2', () => inputDigit(2))}
            {renderButton('3', () => inputDigit(3))}
            {renderButton('+', () => performOperation('+'), [styles.operatorButton], [styles.operatorText])}
          </View>

          {/* Row 6 */}
          <View style={styles.buttonRow}>
            {renderButton('0', () => inputDigit(0), [styles.zeroButton])}
            {renderButton('.', inputDecimal)}
            {renderButton('=', equals, [styles.equalsButton], [styles.equalsText])}
          </View>

          {/* Row 7 - Additional Functions */}
          <View style={styles.buttonRow}>
            {renderButton('%', percentage, [styles.functionButton], [styles.functionText])}
            {renderButton('√', () => {
              const value = Math.sqrt(parseFloat(displayValue));
              setDisplayValue(String(value));
            }, [styles.functionButton], [styles.functionText])}
            {renderButton('x²', () => {
              const value = Math.pow(parseFloat(displayValue), 2);
              setDisplayValue(String(value));
            }, [styles.functionButton], [styles.functionText])}
            {renderButton('1/x', () => {
              const value = 1 / parseFloat(displayValue);
              setDisplayValue(String(value));
            }, [styles.functionButton], [styles.functionText])}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calculator: {
    width: '95%',
    maxWidth: 400,
    backgroundColor: '#000',
    borderRadius: 20,
    overflow: 'hidden',
  },
  
  // History Display
  historyContainer: {
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingVertical: 10,
    minHeight: 40,
    justifyContent: 'center',
  },
  historyText: {
    color: '#666',
    fontSize: 12,
    textAlign: 'right',
  },

  // Main Display
  display: {
    backgroundColor: '#000',
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    minHeight: 120,
  },
  operationText: {
    fontSize: 20,
    color: '#666',
    marginBottom: 5,
    minHeight: 25,
  },
  displayText: {
    fontSize: 48,
    color: 'white',
    fontWeight: '300',
    textAlign: 'right',
  },

  // Memory Display
  memoryDisplay: {
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  memoryText: {
    color: '#ff9500',
    fontSize: 14,
    fontWeight: '500',
  },

  // Button Container
  buttonContainer: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  // Button Styles
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    fontSize: 30,
    color: 'white',
    fontWeight: '400',
  },

  // Special Button Styles
  operatorButton: {
    backgroundColor: '#ff9500',
    shadowColor: '#ff9500',
    shadowOpacity: 0.4,
  },
  operatorText: {
    fontSize: 30,
    color: 'white',
    fontWeight: '500',
  },

  equalsButton: {
    backgroundColor: '#ff9500',
    shadowColor: '#ff9500',
    shadowOpacity: 0.4,
  },
  equalsText: {
    fontSize: 30,
    color: 'white',
    fontWeight: '500',
  },

  clearButton: {
    backgroundColor: '#a5a5a5',
    shadowColor: '#a5a5a5',
    shadowOpacity: 0.4,
  },
  clearText: {
    fontSize: 24,
    color: '#000',
    fontWeight: '500',
  },

  memoryButton: {
    backgroundColor: '#2d2d2d',
    shadowColor: '#2d2d2d',
    shadowOpacity: 0.4,
  },

  functionButton: {
    backgroundColor: '#2d2d2d',
    shadowColor: '#2d2d2d',
    shadowOpacity: 0.4,
  },
  functionText: {
    fontSize: 20,
    color: 'white',
    fontWeight: '500',
  },

  zeroButton: {
    width: 155,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
