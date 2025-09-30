import mysql.connector

def check_documents_in_database():
    try:
        # Connect to database
        conn = mysql.connector.connect(
            host='localhost',
            user='root',
            password='8858',
            database='nal'
        )
        
        cursor = conn.cursor()
        
        # Check documents table
        cursor.execute("SELECT * FROM realestate_backend_propertydocument ORDER BY uploaded_at DESC LIMIT 5")
        documents = cursor.fetchall()
        
        print("Documents in database:")
        print("=" * 80)
        
        if documents:
            # Get column names
            cursor.execute("DESCRIBE realestate_backend_propertydocument")
            columns = [col[0] for col in cursor.fetchall()]
            
            for doc in documents:
                print(f"Document ID: {doc[0]}")
                print(f"Listing ID: {doc[5]}")  # listing_id column
                print(f"Document Type: {doc[2]}")  # document_type column
                print(f"Original Filename: {doc[7]}")  # original_filename column
                print(f"File Size: {doc[3]} bytes")  # file_size column
                print(f"Status: {doc[8]}")  # status column
                print(f"Uploaded At: {doc[4]}")  # uploaded_at column
                print("-" * 40)
        else:
            print("No documents found in database")
            
        # Count total documents
        cursor.execute("SELECT COUNT(*) FROM realestate_backend_propertydocument")
        total_count = cursor.fetchone()[0]
        print(f"Total documents in database: {total_count}")
        
        cursor.close()
        conn.close()
        
    except mysql.connector.Error as e:
        print(f"Database error: {e}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_documents_in_database()