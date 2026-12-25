# How to Set the API Key

URL: https://wiki.seeedstudio.com/Sensor/SenseCAP/SenseCAP_Indicator/Set_An_API_Key/

> **CAUTION: Geo-blocking**:
> **Note**: OpenAI API services may not be available in certain countries such as China, Iran, and Russia. Please refer to [the list of supported countries and territories](https://platform.openai.com/docs/supported-countries) for more information.
>
> Ensure that your network environment allows for connectivity to the OpenAI API.

### Get a API key

- **Step 1:** Log in [https://platform.openai.com/signup](https://platform.openai.com/signup) If you don't have an account already, you'll need to sign up for one.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/login.png)

- **Step 2:** Visit your [OpenAI key page](https://platform.openai.com/account/api-keys) or click the menu item "View API keys"

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/key1.png)

- **Step 3:** Create a new key by clicking the "Create new secret key" button. See the image for reference.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/newkey.png)

> **Rate limits:** OpenAI enforces rate limits on the requests you can make to the API. These are applied over requests-per-minute, tokens-per-minute, or in the case of image models, images-per-minute.
>
> Learn more in the [rate limits](https://platform.openai.com/docs/guides/rate-limits/overview) documentation, or reference the [default rate limits](https://platform.openai.com/docs/guides/rate-limits/what-are-the-rate-limits-for-our-api) for your models.

### Set a key

- **Step 4:** Connect to the Indicator via **serial port** (Here, Using the serial monitor tool provided by Arduino IDE).

Select the board and port.

- **Board**: Seeed INDICATOR RP2040
- **Port**: usbserial port

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/chooseboard.png)

- **Step 5:** Open the port monitor.

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/monitor.png)

- **Step 6:** Send the following command to the device to set the APIKey:

```sh
openai_api -k {sk-your apikey}
```

 ![](https://files.seeedstudio.com/wiki/SenseCAP/SenseCAP_Indicator/setkey.png)

You will see the log shows: " `openai_api_key read successful` ", then you are all set. Enjoy your AI journey now!

# **Tech Support**

**Need help with your SenseCAP Indicator? We're here to assist you!**
