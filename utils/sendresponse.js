export function sendResponse(res, STATUS_CODE, CONTENT_TYPE, payload)    {
     res.statusCode = STATUS_CODE;
    res.setHeader('Content-Type', CONTENT_TYPE);
    res.end(payload);
}