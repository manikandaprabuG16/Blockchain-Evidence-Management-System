import json, hashlib, time, os

class Block:
    def __init__(self, index, data, prev_hash=None, timestamp=None, hash=None, previous_hash=None):
        # handle both new and old saved chains
        if not prev_hash and previous_hash:
            prev_hash = previous_hash
        if prev_hash is None:
            prev_hash = "0"  # genesis fallback

        self.index = index
        self.timestamp = timestamp or time.time()
        self.data = data
        self.prev_hash = prev_hash
        self.hash = hash or self.calculate_hash()

    def calculate_hash(self):
        content = f"{self.index}{self.timestamp}{self.data}{self.prev_hash}"
        return hashlib.sha256(content.encode()).hexdigest()


class Blockchain:
    def __init__(self, storage_file="storage/chain.json"):
        self.storage_file = storage_file
        os.makedirs(os.path.dirname(storage_file), exist_ok=True)

        if not os.path.exists(storage_file):
            self.chain = [self.create_genesis_block()]
            self.save_chain()
        else:
            with open(storage_file, "r") as f:
                try:
                    raw = json.load(f)
                    self.chain = [Block(**b) for b in raw]
                except Exception:
                    # fallback if file empty or corrupt
                    self.chain = [self.create_genesis_block()]
                    self.save_chain()

    def create_genesis_block(self):
        return Block(0, {"message": "Genesis Block"}, "0")

    def latest_block(self):
        return self.chain[-1]

    def add_block(self, data):
        prev = self.latest_block()
        new_block = Block(len(self.chain), data, prev.hash)
        self.chain.append(new_block)
        self.save_chain()
        return new_block

    def save_chain(self):
        with open(self.storage_file, "w") as f:
            json.dump([b.__dict__ for b in self.chain], f, indent=2)

    def verify(self):
        for i in range(1, len(self.chain)):
            prev = self.chain[i - 1]
            curr = self.chain[i]
            if curr.prev_hash != prev.hash or curr.hash != curr.calculate_hash():
                return {"valid": False, "error_at": i}
        return {"valid": True, "message": "Blockchain is valid"}
