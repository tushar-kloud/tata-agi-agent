export interface Message {
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export const sendMessageToAPI = async (inputText: string): Promise<Message> => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}?stream=false`,
            {
                method: "POST",
                headers: new Headers({
                    "x-api-key": process.env.NEXT_PUBLIC_API_KEY || "",
                    "Content-Type": "application/json",
                }),
                body: JSON.stringify({
                    input_value: inputText,
                    output_type: "chat",
                    input_type: "chat",
                }),
            }
        );

        const data = await response.json();
        console.log("API Response:", data);

        // Extract the relevant message from the response
        const messageText = data.outputs[0]?.outputs[0]?.results?.message?.text || "Sorry, I couldn't process that request.";
        console.log("Message Text:", messageText);
        return {
            text: messageText,
            isUser: false,
            timestamp: new Date(),
        };
    } catch (error) {
        console.error("Error:", error);
        return {
            text: "Sorry, there was an error connecting to the assistant.",
            isUser: false,
            timestamp: new Date(),
        };
    }
};