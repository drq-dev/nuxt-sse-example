export default defineEventHandler(async (event) => {
  const eventStream = createEventStream(event);

  let counter = 0;
  const interval = setInterval(async () => {
    await eventStream.push(`data: ${counter}\n\n`);
    counter++;
  }, 1000);

  // cleanup the interval and close the stream when the connection is terminated
  eventStream.onClosed(async () => {
    console.log("closing SSE...");
    clearInterval(interval);
    await eventStream.close();
  });

  return eventStream.send();
});
