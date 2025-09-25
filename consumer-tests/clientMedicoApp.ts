
const axios = require('axios');
async function uploadLicense(baseUrl:string, licenseData:any) {
    return await axios.post(`${baseUrl}/licenses`, licenseData, );
}
export default uploadLicense