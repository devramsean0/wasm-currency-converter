import { createResource, type Component } from 'solid-js';
import init, { convert } from 'fortran-currency-converter'

const App: Component = () => {

  const doConversion = async () => {
    await init();
    const conversionResult = convert(100, 1.5);
    return conversionResult;
  };

  const [result] = createResource(doConversion);
  return (
    <>
      <p class="text-4xl text-green-700 text-center py-20">Hello tailwind!</p>

      <p class="text-center text-lg">
        {result.loading && 'Loading conversion...'}
        {result.error && `Failed to load conversion: ${result.error}`}
        {!result.loading && !result.error && result()}
      </p>
    </>
  );
};

export default App;
