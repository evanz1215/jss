import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  align-items: baseline;
  direction: ltr;
`;

const Amount = styled.span`
  color: rgba(var(--white), 0.9);
  font: 0.875em var(--mainFontMedium);
`;

const Currency = styled.b`
  color: rgba(var(--white), 0.5);
  font: 0.875em var(--mainFont);
  margin-left: 0.25em;
`;

interface AmountBoxProps {
  amount: number;
  currency: string;
  testId?: string;
}

export default function AmountBox({ amount, currency, testId = 'amount-box' }: AmountBoxProps) {
  return (
    <Wrapper data-testid={testId}>
      <Amount data-testid={`${testId}_amount`}>
        {amount.toLocaleString()}
      </Amount>
      <Currency data-testid={`${testId}_currency`}>{currency}</Currency>
    </Wrapper>
  );
}
