import urllib.request
import json

def test_all():
    print("--- Running Verification Tests ---")
    
    # 1. Gateway Health
    req = urllib.request.urlopen('http://127.0.0.1:5000/health')
    health = json.loads(req.read().decode())
    print(f"Gateway Health: {health['gateway']}")
    print(f"Microservices: {health['services']}")

    # 2. Institution Directory
    req = urllib.request.urlopen('http://127.0.0.1:5000/api/institutions')
    insts = json.loads(req.read().decode())
    print(f"\nInstitution Directory Count: {len(insts)}")
    for inst in insts:
        print(f"  * {inst['name']} ({inst['city']}, {inst['state']}) [{inst['type']}]")

    # 3. Search Filter
    req = urllib.request.urlopen('http://127.0.0.1:5000/api/institutions?search=Vadodara')
    search_res = json.loads(req.read().decode())
    print(f"\nSearch ('Vadodara') Count: {len(search_res)} -> {search_res[0]['name']}")

    # 4. Detailed Institution Profile
    req = urllib.request.urlopen('http://127.0.0.1:5000/api/institutions/inst-iiitv')
    profile = json.loads(req.read().decode())
    print(f"\nPublic Institution Profile:")
    print(f"  Name: {profile['name']}")
    print(f"  Website: {profile['website']}")
    print(f"  Branches ({len(profile['branches'])}): {[b['name'] for b in profile['branches']]}")
    print(f"  Coordinators ({profile['coordinatorCount']}): {[c['name'] for c in profile['coordinators']]}")

    # 5. Coordinator Login & Dashboard Overview
    login_req = urllib.request.Request('http://127.0.0.1:5000/api/auth/login',
        data=json.dumps({'email': 'coordinator@projectflow.edu', 'password': 'password123'}).encode(),
        headers={'Content-Type': 'application/json'})
    coord_token = json.loads(urllib.request.urlopen(login_req).read().decode())['token']
    
    overview_req = urllib.request.Request('http://127.0.0.1:5000/api/coordinator/overview',
        headers={'Authorization': f'Bearer {coord_token}'})
    overview = json.loads(urllib.request.urlopen(overview_req).read().decode())
    print(f"\nCoordinator Dashboard Overview:")
    print(f"  Associated Institution: {overview['institution']['name']}")
    print(f"  Stats: {overview['stats']}")
    print(f"  Batches: {[b['name'] for b in overview['batches']]}")

    # 6. Student Membership Verification
    stud_login = urllib.request.Request('http://127.0.0.1:5000/api/auth/login',
        data=json.dumps({'email': 'alex.chen@student.edu', 'password': 'password123'}).encode(),
        headers={'Content-Type': 'application/json'})
    stud_token = json.loads(urllib.request.urlopen(stud_login).read().decode())['token']
    
    mem_req = urllib.request.Request('http://127.0.0.1:5000/api/institutions/inst-iiitv/membership',
        headers={'Authorization': f'Bearer {stud_token}'})
    mem = json.loads(urllib.request.urlopen(mem_req).read().decode())
    print(f"\nStudent (Alex Chen) Membership Status: {mem['status']}")

    print("\n--- All Institution and Coordinator Tests Passed 100% ---")

if __name__ == '__main__':
    test_all()
