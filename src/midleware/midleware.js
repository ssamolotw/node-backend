

export const serverLogger = (req, res ,next) => {
    if(req.path != '/api/hello'){
    console.log(`[${req.method}, ${req.url}, ${req.path}]`);
    }
    next();
}