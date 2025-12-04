
const { processPdf } = require('./agent');

async function main() {
  if (process.argv.length < 3) {
    console.log('Please provide the path to a PDF file.');
    return;
  }

  const filePath = process.argv[2];
  const { summary, exercises } = await processPdf(filePath);

  console.log('Summary:');
  console.log(summary);
  console.log('\nExercises:');
  for (const exercise of exercises) {
    console.log(`- ${exercise.question}`);
  }
}

main();
