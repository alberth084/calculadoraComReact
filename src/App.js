import { Container, Content, Row } from './style';
import Input from './components/input';
import Button from './components/buttom';
import { useState } from 'react';

function App() {
  const [currentNumber, setCurrentNumber] = useState('0');

  const[firstNumber, setFirstNumber] = useState('0');

  const[operation, setOperation] = useState('');

  
  const handClear = () => {
    setCurrentNumber('0');
  }
  const handleadAddNumber = (num) => { 
    
    setCurrentNumber(prev => `${prev == '0' ? ' ' : prev}${num}`); 
}

  const handleSumNumbers = () => {
    if(firstNumber === '0'){

      setFirstNumber(String(currentNumber));
      handClear();
      setOperation('+');


     }

    else{
   
      const sum = Number(firstNumber) + Number(currentNumber);

      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    
  }
  }
   const handleLessNumbers = () => {
    if(firstNumber === '0'){

      setFirstNumber(String(currentNumber));
      handClear();
      setOperation('-');


     }

    else{
   
      const sum = Number(firstNumber) - Number(currentNumber);

      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    
  }
  }

const handleDivisionNumbers = () => {
    if(firstNumber === '0'){

      setFirstNumber(String(currentNumber));
      handClear();
      setOperation('/');


     }

    else{
   
      const sum = Number(firstNumber) / Number(currentNumber);

      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    
  }
  }

  const handleMultiNumbers = () => {
    if(firstNumber === '0'){

      setFirstNumber(String(currentNumber));
      handClear();
      setOperation('*');


     }

    else{
   
      const sum = Number(firstNumber) * Number(currentNumber);

      setCurrentNumber(String(sum));
      setFirstNumber('0');
      setOperation('');
    
  }
  }




const handleEquals = () => {
    if(firstNumber !== '0' && operation !== '' && currentNumber !== '0'){

      switch(operation){
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleLessNumbers();
          break;
        case '/':
          handleDivisionNumbers();
          break;
          case '*':
            handleMultiNumbers();
            break;
         default:
            break;
      }


     }

    }  

   return (
     <Container>
      <Content >
        <Input value={currentNumber}/>
        <Row>
          <Button label='7'onClick={() => handleadAddNumber('9')}/> 
          <Button label='8'onClick={() => handleadAddNumber('8')}/>
          <Button label='9'onClick={() => handleadAddNumber('7')}/> 
          <Button label='x'onClick={handleMultiNumbers}/>
        </Row>
          <Row>
          <Button label='4'onClick={() => handleadAddNumber('4')}/>
          <Button label='5'onClick={() => handleadAddNumber('5')}/>
          <Button label='6'onClick={() => handleadAddNumber('6')}/>
          <Button label='/'onClick={handleDivisionNumbers}/>
        </Row>

        <Row>
          <Button label='1'onClick={()=> handleadAddNumber('1')}/>
          <Button label='2'onClick={()=> handleadAddNumber('2')}/>
          <Button label='3'onClick={() => handleadAddNumber('3')}/>
          <Button label='-'onClick={handleLessNumbers}/>
        </Row>
        <Row> 
          <Button label='0'onClick={() => handleadAddNumber('0')}/>
          <Button label='='onClick={handleEquals}/>
          <Button label='c'onClick={handClear}/>
          <Button label='+'onClick={handleSumNumbers}/>
        </Row>
     
       </Content>     
    </Container>  
  );
}

export default App;
