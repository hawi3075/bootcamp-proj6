export const getHome = (req, res) => {
    res.json({ message: "welcome to the home rute" });
};

export const getAbout = (req, res) => {
    res.json({ message: "this is an express mvc back end" });
};

export const getContact = (req, res) => {
    res.json({ message: "contact as part change hawig@gmail.com" });
};

export const getStatus = (req, res) => {
    res.json({ 
        greeting: "Hello, Developer!",
        time: new Date().toLocaleTimeString() 
    });
};

export const postData = (req, res) => {
    res.json({
        status: "JSON received successfully",
        yourData: req.body
    });
};