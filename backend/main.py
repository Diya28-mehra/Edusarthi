from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select
from webdriver_manager.chrome import ChromeDriverManager
import time
import logging

# Configure logging
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = FastAPI()

class PredictorRequest(BaseModel):
    field: str  # 'mba', 'engineering', 'medical', 'design'
    exam_name: str  # 'CAT', 'XAT', 'SNAP', etc.
    score: str  # Score or percentile
    category: str = "General"  # Category (General, OBC, SC, ST, etc.)

@app.get("/")
def root():
    return {"message": "Welcome to Edusarthi College Predictor API"}

@app.post("/predict-colleges/")
async def predict_colleges(request: PredictorRequest):
    try:
        colleges = fetch_colleges(
            request.field,
            request.exam_name,
            request.score,
            request.category
        )
        return {"colleges": colleges}
    except Exception as e:
        logger.error(f"Error in prediction: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

def fetch_colleges(field, exam_name, score, category):
    """Scrape college predictions from Shiksha.com based on input parameters"""
    logger.info(f"Starting college prediction for {exam_name} with score {score}")
    
    # Setup Chrome options
    options = Options()
    # Comment out headless mode for debugging - this will show the browser window
    # options.add_argument("--headless")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--window-size=1920,1080")
    
    # Create a debug directory for screenshots
    import os
    debug_dir = "debug_screenshots"
    os.makedirs(debug_dir, exist_ok=True)
    
    driver = None
    
    try:
        # Initialize the Chrome driver
        driver = webdriver.Chrome(
            service=Service(ChromeDriverManager().install()),
            options=options
        )
        
        wait = WebDriverWait(driver, 15)
        
        # Step 1: Open the college predictor page
        url = f"https://www.shiksha.com/{field}/college-predictor"
        logger.info(f"Opening URL: {url}")
        driver.get(url)
        
        # Take a screenshot of the initial page
        driver.save_screenshot(f"{debug_dir}/1_initial_page.png")
        logger.info(f"Saved initial page screenshot to {debug_dir}/1_initial_page.png")
        
        # Check if we're on a login page
        if "login" in driver.current_url.lower() or "sign" in driver.current_url.lower():
            logger.warning("Redirected to login page! Current URL: " + driver.current_url)
            driver.save_screenshot(f"{debug_dir}/login_redirect.png")
            raise Exception("Redirected to login page - need to handle authentication")
        
        # Print current URL for debugging
        logger.info(f"Current URL after loading: {driver.current_url}")
        
        # Wait for page to load
        time.sleep(5)
        
        # Dump page source to a file for inspection
        with open(f"{debug_dir}/page_source.html", "w", encoding="utf-8") as f:
            f.write(driver.page_source)
        logger.info(f"Saved page source to {debug_dir}/page_source.html")
        
        # Take another screenshot after waiting
        driver.save_screenshot(f"{debug_dir}/2_after_wait.png")
        
        # Step 2: Select exam
        logger.info(f"Selecting exam: {exam_name}")
        
        # Take screenshot before clicking
        driver.save_screenshot(f"{debug_dir}/3_before_exam_select.png")
        
        try:
            # Method 1: Directly using the input checkbox with data attribute
            logger.info("Trying to find exam via checkbox input")
            input_elements = driver.find_elements(By.CSS_SELECTOR, "input.selectedExam")
            logger.info(f"Found {len(input_elements)} checkboxes with class 'selectedExam'")
            
            # Look for any checkbox that's associated with our exam
            for inp in input_elements:
                try:
                    # Try to find the associated label
                    input_id = inp.get_attribute("id")
                    logger.info(f"Checking input with id: {input_id}")
                    
                    # Find the label for this input
                    label = driver.find_element(By.XPATH, f"//label[@for='{input_id}']")
                    label_text = label.text
                    logger.info(f"Label text: {label_text}")
                    
                    if exam_name in label_text:
                        logger.info(f"Found matching checkbox for {exam_name}")
                        driver.execute_script("arguments[0].click();", inp)
                        logger.info("Selected exam using checkbox input")
                        break
                except Exception as ex:
                    logger.info(f"Error processing input {inp}: {str(ex)}")
            
        except Exception as e:
            logger.info(f"Checkbox selection failed: {str(e)}")
            try:
                # Method 2: Using the exact class and structure from screenshot
                logger.info("Trying to find exam via span.exam-name")
                exam_elements = driver.find_elements(By.CSS_SELECTOR, "span.exam-name")
                logger.info(f"Found {len(exam_elements)} elements with class 'exam-name'")
                
                for elem in exam_elements:
                    elem_text = elem.text
                    logger.info(f"Found span.exam-name with text: {elem_text}")
                    if exam_name in elem_text:
                        # Click the parent label
                        label = elem.find_element(By.XPATH, "./ancestor::label")
                        driver.execute_script("arguments[0].click();", label)
                        logger.info(f"Selected exam using span.exam-name with text: {elem_text}")
                        break
                
            except Exception as e2:
                logger.info(f"span.exam-name selection failed: {str(e2)}")
                try:
                    # Method 3: Using simple div contains text approach
                    logger.info("Trying simple text contains approach")
                    elements = driver.find_elements(By.XPATH, f"//*[contains(text(),'{exam_name}')]")
                    logger.info(f"Found {len(elements)} elements containing text '{exam_name}'")
                    
                    if elements:
                        # Click the first element's parent that looks clickable
                        for elem in elements:
                            try:
                                # Try to find a clickable parent (label, div, etc.)
                                parent = elem.find_element(By.XPATH, "./ancestor::label | ./ancestor::div[contains(@class, 'exam')]")
                                driver.execute_script("arguments[0].click();", parent)
                                logger.info(f"Clicked parent of element containing '{exam_name}'")
                                break
                            except:
                                # If we can't find a good parent, just click the element itself
                                driver.execute_script("arguments[0].click();", elem)
                                logger.info(f"Clicked directly on element containing '{exam_name}'")
                                break
                except Exception as e3:
                    logger.error(f"All selection methods failed: {str(e3)}")
                    
                    # Last resort - JavaScript approach
                    logger.info("Using JavaScript to find and click element")
                    driver.execute_script(f"""
                    // Try to find and click on exam
                    function clickExam() {{
                        // Method 1: Look for element with exact text
                        var elements = document.querySelectorAll('*');
                        for (var i = 0; i < elements.length; i++) {{
                            if (elements[i].textContent.trim() === '{exam_name}') {{
                                console.log('Found exact match:', elements[i]);
                                elements[i].click();
                                return true;
                            }}
                        }}
                        
                        // Method 2: Look for elements containing text
                        for (var i = 0; i < elements.length; i++) {{
                            if (elements[i].textContent.includes('{exam_name}')) {{
                                console.log('Found containing match:', elements[i]);
                                elements[i].click();
                                return true;
                            }}
                        }}
                        
                        return false;
                    }}
                    
                    return clickExam();
                    """)
        
        # Take screenshot after clicking exam
        driver.save_screenshot(f"{debug_dir}/4_after_exam_select.png")
        
        # Step 3: Click Next button
        logger.info("Clicking Next button")
        try:
            next_buttons = driver.find_elements(By.XPATH, "//button[contains(text(), 'Next')]")
            logger.info(f"Found {len(next_buttons)} Next buttons")
            
            if next_buttons:
                driver.execute_script("arguments[0].click();", next_buttons[0])
                logger.info("Clicked Next button")
            else:
                logger.warning("No Next button found!")
                # Try looking for any buttons
                buttons = driver.find_elements(By.TAG_NAME, "button")
                logger.info(f"Found {len(buttons)} buttons")
                for btn in buttons:
                    btn_text = btn.text
                    logger.info(f"Button text: {btn_text}")
                    if "next" in btn_text.lower():
                        driver.execute_script("arguments[0].click();", btn)
                        logger.info(f"Clicked button with text: {btn_text}")
                        break
        except Exception as e:
            logger.error(f"Error clicking Next button: {str(e)}")
        
        # Take screenshot after Next button
        driver.save_screenshot(f"{debug_dir}/5_after_next_button.png")
        
        # At each step, print current URL
        logger.info(f"Current URL after Next button: {driver.current_url}")
        
        # Rest of the code remains mostly the same
        # ...
        
        # Step 4: Enter score
        logger.info(f"Entering score: {score}")
        try:
            score_inputs = driver.find_elements(By.XPATH, "//input[@placeholder='Percentile' or @placeholder='Score' or contains(@placeholder, 'score') or contains(@placeholder, 'percentile')]")
            logger.info(f"Found {len(score_inputs)} score input fields")
            
            if score_inputs:
                score_inputs[0].clear()
                score_inputs[0].send_keys(score)
                logger.info("Entered score")
            else:
                logger.warning("No score input field found!")
                # Try any input field as a fallback
                inputs = driver.find_elements(By.TAG_NAME, "input")
                if inputs:
                    logger.info(f"Found {len(inputs)} input fields, trying the first numeric one")
                    for inp in inputs:
                        inp_type = inp.get_attribute("type")
                        if inp_type in ["text", "number"]:
                            inp.clear()
                            inp.send_keys(score)
                            logger.info(f"Entered score in input with type: {inp_type}")
                            break
        except Exception as e:
            logger.error(f"Error entering score: {str(e)}")
        
        # Take screenshot after entering score
        driver.save_screenshot(f"{debug_dir}/6_after_score_entry.png")
        
        # Step 5: Select category
        logger.info(f"Selecting category: {category}")
        try:
            category_dropdowns = driver.find_elements(By.TAG_NAME, "select")
            logger.info(f"Found {len(category_dropdowns)} select dropdowns")
            
            if category_dropdowns:
                select = Select(category_dropdowns[0])
                options = [option.text for option in select.options]
                logger.info(f"Available options: {options}")
                
                # Find best match for category
                matching_option = None
                for option in options:
                    if category.lower() in option.lower():
                        matching_option = option
                        break
                
                if matching_option:
                    select.select_by_visible_text(matching_option) 
                    logger.info(f"Selected category option: {matching_option}")
                else:
                    logger.warning(f"No matching option found for {category}")
                    # Select first option as fallback
                    if options:
                        select.select_by_visible_text(options[0])
                        logger.info(f"Selected first option as fallback: {options[0]}")
            else:
                logger.warning("No category dropdown found!")
        except Exception as e:
            logger.error(f"Error selecting category: {str(e)}")
        
        # Take screenshot after category selection
        driver.save_screenshot(f"{debug_dir}/7_after_category_selection.png")
        
        # Step 6: Click Predict Results
        logger.info("Clicking Predict Results button")
        try:
            predict_buttons = driver.find_elements(By.XPATH, "//button[contains(text(), 'Predict') or contains(text(), 'Result')]")  
            logger.info(f"Found {len(predict_buttons)} predict buttons")
            
            if predict_buttons:
                driver.execute_script("arguments[0].click();", predict_buttons[0])
                logger.info("Clicked Predict Results button")
            else:
                logger.warning("No Predict Results button found!")
                # Try any button as a fallback
                buttons = driver.find_elements(By.TAG_NAME, "button")
                for btn in buttons:
                    btn_text = btn.text
                    if "predict" in btn_text.lower() or "result" in btn_text.lower() or "submit" in btn_text.lower():
                        driver.execute_script("arguments[0].click();", btn)
                        logger.info(f"Clicked button with text: {btn_text}")
                        break
        except Exception as e:
            logger.error(f"Error clicking Predict Results button: {str(e)}")
        
        # Take screenshot after predict button
        driver.save_screenshot(f"{debug_dir}/8_after_predict_click.png")
        
        # Wait for results and log current URL
        time.sleep(5)
        logger.info(f"Current URL after predict button: {driver.current_url}")
        
        # Take screenshot after results load
        driver.save_screenshot(f"{debug_dir}/9_after_results_load.png")
        
        # Step 7: Extract college data  
        logger.info("Extracting college names")
        college_data = []
        
        try:
            # Wait for college listings to appear
            wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, ".instituteName, .college-name")))
            
            # Take screenshot of college results
            driver.save_screenshot(f"{debug_dir}/10_college_results.png")
            
            # Try different selectors based on the site structure
            college_elements = driver.find_elements(By.CSS_SELECTOR, ".instituteName a, .college-name a")
            logger.info(f"Found {len(college_elements)} college elements with primary selector")
            
            if not college_elements:
                college_elements = driver.find_elements(By.CSS_SELECTOR, ".instituteName, .college-name")
                logger.info(f"Found {len(college_elements)} college elements with secondary selector")
            
            # Extract college names
            for element in college_elements[:30]:  # Limit to first 30 colleges
                college_name = element.text.strip()
                if college_name:
                    college_data.append(college_name)
            
            logger.info(f"Successfully extracted {len(college_data)} colleges")
            
            # If we still don't have colleges, try a different approach
            if not college_data:
                logger.info("Trying alternative method to find colleges")
                # Look for any elements that might contain college names
                potential_elements = driver.find_elements(By.XPATH, 
                    "//div[contains(@class, 'college') or contains(@class, 'institute')]")
                
                logger.info(f"Found {len(potential_elements)} potential college elements")
                
                for element in potential_elements[:30]:
                    college_name = element.text.strip()
                    if college_name and len(college_name) > 5:  # Simple filter for valid names
                        college_data.append(college_name)
                
                logger.info(f"Extracted {len(college_data)} colleges with alternative method")
            
        except Exception as e:
            logger.error(f"Error extracting college names: {str(e)}")
        
        return college_data
        
    except Exception as e:
        logger.error(f"Error during scraping: {str(e)}")
        raise e
    
    finally:
        if driver:
            driver.quit()
            logger.info("Browser closed")

# For direct script execution
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)