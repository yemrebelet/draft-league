import{createRequire}from'module';const require=createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes2, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes2(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// src/server.js
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { networkInterfaces } from "node:os";
import { randomBytes } from "node:crypto";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/players.js
var RAW = {
  "Galatasaray": `U\u011Furcan \xC7ak\u0131r|GK|82
G\xFCnay G\xFCven\xE7|GK|70
Jankat Y\u0131lmaz|GK|61
Davinson S\xE1nchez|CB|83
Abd\xFClkerim Bardakc\u0131|CB|79
Wilfried Singo|RB|81|86,58,69,74,80,84
Chadaille Bitshiabu|CB|74
Ismail Jakobs|LB|77
Eren Elmal\u0131|LB|76
Roland Sallai|RB|79|83,75,75,78,72,76
Kaan Ayhan|CB|73
Kaz\u0131mcan Karata\u015F|LB|68
Arda \xDCnyay|CB|64
Lucas Torreira|DM|83|72,68,81,79,85,79
Mario Lemina|DM|79
Lesley Ugochukwu|DM|77
Gabriel Sara|CM|82
\u0130lkay G\xFCndo\u011Fan|CM|81|56,77,87,82,68,66
Aleksey Batrakov|AM|80
Renato Nhaga|CM|70
Armando G\xFCner|AM|66
Berat Lu\u015F|CM|60
Leroy San\xE9|RW|83|88,80,80,86,40,68
Rafael Le\xE3o|LW|86|92,81,78,89,30,79
Yunus Akg\xFCn|RW|79
Bar\u0131\u015F Y\u0131lmaz|LW|82|91,77,72,79,56,88
Victor Osimhen|ST|88|90,89,68,80,43,87
Deniz G\xFCl|ST|71`,
  "Fenerbah\xE7e": `Ederson|GK|86
Mert G\xFCnok|GK|76
Tar\u0131k \xC7etin|GK|64
Milan \u0160kriniar|CB|83
Nathan Ak\xE9|CB|82
Jayden Oosterwolde|CB|80
Kojo Peprah Oppong|CB|73
Yi\u011Fit Demir|CB|66
N\xE9lson Semedo|RB|80
Mert M\xFCld\xFCr|RB|76
Ognjen Mimovi\u0107|RB|70
Archie Brown|LB|78
Levent Mercan|LB|71
N'Golo Kant\xE9|DM|82|73,66,77,79,86,78
\u0130smail Y\xFCksek|DM|79
Matt\xE9o Guendouzi|CM|82
Bartu\u011F Elmaz|CM|68
Marco Asensio|AM|84|72,86,85,84,42,64
\u0130rfan Kahveci|AM|78
Mason Greenwood|RW|86|84,88,79,87,36,71
Kerem Akt\xFCrko\u011Flu|LW|81
Dorgeles Nene|RW|79|90,74,70,82,44,72
O\u011Fuz Ayd\u0131n|RW|75
Amara Diouf|LW|70
Romelu Lukaku|ST|82|68,84,72,73,37,86
Vedat Muriqi|ST|81|65,83,67,69,46,88`,
  "Be\u015Fikta\u015F": `Alexander N\xFCbel|GK|80
Do\u011Fan Alemdar|GK|71
Emir Ya\u015Far|GK|60
Emmanuel Agbadou|CB|79
Tiago Djal\xF3|CB|77
Emirhan Top\xE7u|CB|75
Yasin \xD6zcan|CB|74
\xDCmit Akda\u011F|CB|71
Amir Murillo|RB|79
Taylan Bulut|RB|73
R\u0131dvan Y\u0131lmaz|LB|76
Kassoum Ouattara|LB|75
Azem Yorta\xE7|CB|60
Wilfred Ndidi|DM|81|66,63,73,71,84,83
Salih \xD6zcan|DM|76
Kartal Y\u0131lmaz|CM|71
Orkun K\xF6k\xE7\xFC|CM|83|70,81,87,81,68,71
Fabio Miretti|CM|76
Junior Olaitan|AM|75
Leandro Trossard|LW|84|80,84,82,85,48,67
V\xE1clav \u010Cern\xFD|RW|78
Milot Rashica|RW|76
Ernest Poku|LW|77|91,73,69,79,36,68
Can Kele\u015F|LW|67
Du\u0161an Vlahovi\u0107|ST|85|76,88,65,76,35,83
Oh Hyeon-gyu|ST|79
Semih K\u0131l\u0131\xE7soy|ST|75
Mustafa Hekimo\u011Flu|ST|71
\u0130lhan Fak\u0131l\u0131|ST|67`,
  "Trabzonspor": `Andr\xE9 Onana|GK|82
Onuralp \xC7evikkan|GK|66
Ahmet Do\u011Fan Y\u0131ld\u0131r\u0131m|GK|62
Stefan Savi\u0107|CB|77
Arseniy Batahov|CB|77
Chibuike Nwaiwu|CB|75
Samet Akaydin|CB|72
Cenk \xD6zkacar|CB|73
Wagner Pina|RB|76
Sidny Lopes Cabral|LB|75
Mustafa Eskihella\xE7|LB|73
Fabinho|DM|80|56,66,79,73,84,79
Batista Mendy|DM|76
Okay Yoku\u015Flu|DM|74
Benjamin Bouchouari|CM|75
Tim Jabol-Folcarelli|CM|75
Ozan Tufan|CM|74
Ruslan Malinovskyi|CM|77|64,84,81,74,60,73
Ernest Mu\xE7i|AM|78
Cihan \xC7anak|AM|69
Melih Kabasakal|CM|64
Mohamed Salah|RW|88|85,89,85,87,42,73
Aral \u015Eim\u015Fir|LW|76
Noah Saviolo|LW|72
Metehan Mimaro\u011Flu|RW|65
Paul Onuachu|ST|82|60,84,64,66,45,90
Richarlison|ST|80
Franculino|ST|78
Umut Nayir|ST|70`,
  "Ba\u015Fak\u015Fehir": `Muhammed \u015Eengezer|GK|75
Volkan Babacan|GK|67
Deniz Dilmen|GK|63
Jerome Opoku|CB|76
Ousseynou Ba|CB|74
Emin Bayram|CB|69
Hamza G\xFCreler|CB|66
Onur Bulut|RB|72
\xD6mer Ali \u015Eahiner|RB|70
Christopher Op\xE9ri|LB|73
Micha\u0142 Karbownik|LB|73
Saba Kharebashvili|LB|68
Onur Erg\xFCn|DM|69
Umut G\xFCne\u015F|DM|72
Olivier Kemen|CM|75
Jakub Ka\u0142uzi\u0144ski|CM|73
Berkay \xD6zcan|CM|73
Abbosbek Fayzullaev|AM|77
Edin Vi\u0161\u0107a|RW|73|68,75,80,75,45,58
Yusuf Sar\u0131|RW|73
Andreas Skov Olsen|RW|76
Ivan Brni\u0107|LW|71
Eldor Shomurodov|ST|80
Davie Selke|ST|74
Bertu\u011F Y\u0131ld\u0131r\u0131m|ST|72
Umut Bozok|ST|69`,
  "Amed": `Alban Lafont|GK|77
Burak Bozan|GK|66
Veysel Sapan|GK|60
Lumbardh Dellova|CB|74
David Bates|CB|70
Amadou Ciss\xE9|CB|69
Mehmet Ye\u015Fil|CB|67
Mira\xE7 Acer|CB|63
Umut Mera\u015F|LB|72
Kahraman Demirta\u015F|RB|68
Ali Turap B\xFClb\xFCl|RB|63
Rayan Raveloson|DM|75
G\xF6khan G\xFCl|DM|70
Cem \xDCst\xFCnda\u011F|CM|70
Furkan Soyalp|CM|71
Berk K\u0131z\u0131ldemir|CM|63
Rayan Lutin|AM|71
Dia Saba|AM|76
Ermal Krasniqi|LW|76
Samuel Ballet|LW|74
Yira Sor|RW|75
Dilhan Demir|RW|64
Mohamed Khalil|ST|66
Muhammed Y\u0131ld\u0131r\u0131m|ST|63
Mbaye Diagne|ST|74
Gift Orban|ST|82|87,85,66,79,34,80`,
  "Kocaelispor": `Aleksandar Jovanovi\u0107|GK|74
Onurcan Piri|GK|64
Serhat \xD6zta\u015Fdelen|GK|62
Matej Maglica|CB|74
Tanguy Zoukrou|CB|72
Emir Ortakaya|CB|66
Anfernee Dijksteel|RB|72
U\u011Fur Kaan Y\u0131ld\u0131z|RB|64
Massadio Ha\xEFdara|LB|72
Muharrem Cinan|LB|66
Onur \xD6ztonga|LB|62
Show|DM|75
Mahamadou Susoho|DM|70
Berkan Kutlu|CM|73
Haydar Karata\u015F|CM|65
Tayfur Bing\xF6l|CM|72
Ege Bilim|CM|62
Tobias Gulliksen|AM|75
Makana Baku|RW|73
Gon\xE7alo Sousa|LW|71
Arda \xD6zyar|RW|64
Dan Agyei|RW|73
Rigoberto Rivas|LW|73
Bruno Petkovi\u0107|ST|77
Florian Ay\xE9|ST|72
Metehan Altunba\u015F|ST|66`,
  "Kas\u0131mpa\u015Fa": `Andreas Gianniotis|GK|74
Ali Emre Yanar|GK|63
\u015Eant Kazanc\u0131|GK|60
Rodrigo Bec\xE3o|CB|76
Adem Arous|CB|71
Nicholas Opoku|CB|72
Berkay Murato\u011Flu|CB|62
Cl\xE1udio Winck|RB|73
Kamil \xC7\xF6rek\xE7i|RB|66
Godfried Frimpong|LB|70
Mortadha Ben Ouanes|LB|72
Emre Ta\u015Fdemir|LB|67
Caf\xFA|DM|73
Andri Baldursson|DM|71
Ey\xFCp Ayd\u0131n|CM|71
Kerem Demirbay|CM|75
Burak G\xFCltekin|CM|62
Taylan Utku Ayd\u0131n|CM|63
Haris Hajradinovi\u0107|AM|74
Ali Yavuz Kol|LW|66
Fousseni Diabat\xE9|LW|72
Jim Allevinah|RW|73
Adrian Benedyczak|ST|78
Pape Habib Gu\xE8ye|ST|73
Yusuf Baras\u0131|ST|70
Cenk Tosun|ST|70
Kubilay Kanats\u0131zku\u015F|ST|68`,
  "Rizespor": `Yahia Fofana|GK|76
Zafer G\xF6rgen|GK|63
Efe Do\u011Fan|GK|60
Attila Mocsi|CB|74
Modibo Sagnan|CB|75
Husniddin Aliqulov|CB|72
Siaka Bakayoko|CB|69
Tayyip Talha Sanu\xE7|CB|70
Muhammet Taha \u015Eahin|RB|70
Zakaria Ariss|RB|69
Mithat Pala|LB|70
Umut Erdem|LB|62
Moussa Diakit\xE9|DM|72
Taylan Antalyal\u0131|DM|71
Qazim La\xE7i|CM|76
Dal Vare\u0161anovi\u0107|AM|74
Ibrahim Olawoyin|AM|77
Emirhan Y\u0131lmaz|CM|61
Valentin Mih\u0103il\u0103|LW|76
Adedire Mebude|RW|73
Iustin Doicaru|RW|68
Emrecan Bulut|RW|65
Ali Sowe|ST|76
Mame Mor Faye|ST|71
Ahmed Kutucu|ST|73`,
  "G\xF6ztepe": `Luka Gugeshashvili|GK|73
Arda \xD6z\xE7imen|GK|65
Mehmet \u015Eamil \xD6zt\xFCrk|GK|61
Allan God\xF3i|CB|75
Malcom Bokele|CB|75
Taha Alt\u0131karde\u015F|CB|72
Furkan Bay\u0131r|CB|68
Noah Sonko Sundberg|CB|70
Arda Okan Kurtulan|RB|74
Og\xFCn Bayrak|RB|66
Richard Akonnor|LB|68
Novatus Miroshi|DM|75
Rhaldney|DM|74
Alex Matos|CM|72
Alexis Antunes|CM|74
Tino Anjorin|AM|74
Efkan Bekiro\u011Flu|AM|72
G\xF6kdeniz Bayrakdar|LW|71
Bekir Tura\xE7 B\xF6ke|LW|64
Ibrahim Sabra|RW|71
Juan|ST|79
Janderson|ST|75
Andr\xE9 Henrique|ST|72
Sinclair Armstrong|ST|72`,
  "Gen\xE7lerbirli\u011Fi": `G\xF6khan Akkan|GK|71
\u0130rfan Can E\u011Fribayat|GK|73
Berk Deniz \xC7ukurcu|GK|60
Dimitrios Goutas|CB|75
Thalisson|CB|72
Metehan Baltac\u0131|CB|70
Arda \xC7a\u011Fan \xC7elik|CB|63
Pedro Pereira|RB|73
F\u0131ratcan \xDCz\xFCm|RB|66
K\xE9vin Rodrigues|LB|73
Abdurrahim Dursun|LB|67
Ensar \xC7avu\u015Fo\u011Flu|LB|62
Peter Etebo|DM|74
Cheikh Niasse|DM|74
O\u011Fulcan \xDClg\xFCn|DM|71
Rafael Lu\xEDs|CM|71
Salih U\xE7an|CM|73
Ousmane Diabat\xE9|CM|69
Adama Traor\xE9|AM|74
Franco Tongya|AM|73
G\xF6ktu\u011F Erdem|CM|61
Tiago Gouveia|LW|75
Victor Orakpo|RW|70
Erk Aslan|RW|61
S\xE9kou Ko\xEFta|ST|75
Pedro Mendes|ST|72
Prince Martor Jr.|ST|68`,
  "Konyaspor": `Deniz Erta\u015F|GK|74
Bahad\u0131r Han G\xFCng\xF6rd\xFC|GK|66
Egemen Ayd\u0131n|GK|60
Adil Demirba\u011F|CB|74
U\u011Furcan Yaz\u011F\u0131l\u0131|CB|70
Josip \u0106alu\u0161i\u0107|CB|71
Rayyan Baniya|CB|71
Adamo Nagalo|CB|72
Riechedly Bazoer|CB|73
Yhoan Andzouana|RB|71
Guilherme|LB|73
Yasir Suba\u015F\u0131|LB|65
Arif Bo\u015Fluk|LB|68
Marko Jevtovi\u0107|DM|73
Ufuk Akyol|DM|66
Morten Bj\xF8rlo|CM|72
Jo Jin-ho|CM|69
Melih \u0130brahimo\u011Flu|CM|68
Enis Bardhi|AM|75
Pedrinho|AM|73
Deniz T\xFCr\xFC\xE7|AM|71
Diogo Gon\xE7alves|RW|74
Kazeem Olaigbe|LW|73
Sander Svendsen|LW|69
Tunahan Ta\u015F\xE7\u0131|RW|67
Bla\u017E Kramer|ST|74
Jackson Muleka|ST|74`,
  "\xC7orum": `Marcos Felipe|GK|73
Erhan Erent\xFCrk|GK|65
\xC7a\u011Flar S\xF6y\xFCnc\xFC|CB|77
Alexandre Penetra|CB|75
Hrvoje Smol\u010Di\u0107|CB|74
Serdar Saat\xE7\u0131|CB|71
Arda \u015Eeng\xFCl|CB|66
G\xF6khan Sazda\u011F\u0131|RB|72
H\xFCseyin Bulut|RB|62
Andrei Borza|LB|72
Cemali Sertel|LB|67
Ylber Ramadani|DM|76
Berat \xD6zdemir|DM|72
Mohamed Diomande|CM|76
Ermin Mahmi\u0107|CM|75
Markus Karlsbakk|CM|70
Atakan Akkaynak|CM|69
Ahmed Ild\u0131z|CM|67
Fredy|AM|73
G\xF6ktan G\xFCrp\xFCz|AM|70
Emircan G\xFCrl\xFCk|LW|69
Cengiz \xDCnder|RW|77|82,79,77,81,38,58
Alexandros Kyziridis|LW|74
Youssoufa Moukoko|ST|76
Mame Thiam|ST|72
Jes\xFAs Ram\xEDrez|ST|73`,
  "Erzurumspor": `Matija Orbani\u0107|GK|70
Ertu\u011Frul Ta\u015Fk\u0131ran|GK|66
Erkan Anapa|GK|60
Nihad Mujaki\u0107|CB|73
Amar G\xEBrxhaliu|CB|71
Mustafa Yumlu|CB|67
Cengizhan Bayrak|CB|63
Festy Ebosele|RB|74|89,62,67,75,68,76
Orhan Ovac\u0131kl\u0131|RB|67
Guram Giorbelidze|LB|71
Yakup K\u0131rtay|LB|64
Elisha Owusu|DM|73
Brandon Baiye|DM|71
Lawrence Agyekum|CM|71
Sefa Akg\xFCn|CM|67
Emirhan Acar|CM|60
Miguel Cardoso|LW|72
Mart\xEDn Rodr\xEDguez|LW|70
Gyrano Kerk|RW|72
Nariman Akhundzade|RW|70
Ibrahim Diabate|ST|73
Eren Tozlu|ST|67
Mustafa Fettaho\u011Flu|ST|65`,
  "Alanyaspor": `Paulo Victor|GK|71
Mert Bayram|GK|62
Nuno Lima|CB|73
Fidan Aliti|CB|73
Fatih Aksoy|CB|71
Bedirhan \xD6zyurt|CB|65
Bilal Demira\u011F|CB|60
Florent Hadergjonaj|RB|74
Ruan|RB|70
Yusuf \xD6zdemir|LB|71
Gaius Makouta|DM|75
Maestro|DM|71
Arouna Soro|CM|67
Enes Keskin|CM|66
\u0130zzet \xC7elik|CM|66
Ianis Hagi|AM|77
Emre Demir|AM|68
\u0130brahim Kaya|RW|70
Paolo Fernandes|RW|72
Meschak Elia|LW|76
Omar Ben Ali|LW|66
Hwang Ui-jo|ST|73
Iv\xE1n C\xE9dric|ST|70
Arda Usluo\u011Flu|ST|61`,
  "Samsunspor": `Okan Kocuk|GK|76
Bilal Bayaz\u0131t|GK|66
Efe Yi\u011Fit \xDCst\xFCn|GK|60
Strahinja Erakovi\u0107|CB|75
Igor Drapi\u0144ski|CB|72
Gabriele Guarino|CB|73
Bedirhan \xC7etin|CB|64
Yunus Emre \xC7ift|CB|66
Joe Mendes|RB|73
Mustafa Tan|RB|62
Logi T\xF3masson|LB|73
Enes Albak|LB|64
Celil Y\xFCksel|DM|72
Elliot Watt|CM|72
Yal\xE7\u0131n Kayan|CM|72
Samed Onur|CM|64
Anto Sekongo|CM|66
Oskar \xD8hlenschl\xE6ger|AM|72
Afonso Sousa|AM|77
Emre K\u0131l\u0131n\xE7|LW|73
Tanguy Coulibaly|LW|74
Jaur\xE8s Assoumou|LW|71
Elayis Tav\u015Fan|RW|74
Saikuba Jarju|ST|68
Fatih Kaya|ST|69
Mohamed Bayo|ST|75`,
  "Gaziantep": `Kacper Tobiasz|GK|75
Ataberk Dadakdeniz|GK|62
Cemilhan Aslan|GK|60
Myenty Abena|CB|73
Arda K\u0131z\u0131lda\u011F|CB|72
Abakar Sylla|CB|74
Efe Sar\u0131kaya|CB|61
Luis P\xE9rez|RB|72
Naz\u0131m Sangar\xE9|RB|65
Deian Sorescu|RB|73
Florin \u0218tefan|LB|70
Kerim \xC7alhano\u011Flu|LB|68
Drissa Camara|DM|71
Karamba Gassama|DM|69
Ulrich Meleke|DM|67
Juninho Bacuna|CM|73
Victor Gidado|CM|68
Og\xFCn \xD6z\xE7i\xE7ek|CM|69
Kacper Koz\u0142owski|AM|75
Alexandru Maxim|AM|74|52,76,82,75,42,55
Mirza Cihan|LW|65
Sontje Hansen|RW|73
Enver Kula\u0161in|RW|70
Halil Dervi\u015Fo\u011Flu|ST|71
Trivante Stewart|ST|69
Serdar Dursun|ST|67`,
  "Ey\xFCpspor": `Hora\u021Biu Moldovan|GK|74
Emre Bilgin|GK|65
Umut Keseci|GK|60
Jawad El Yamiq|CB|72
Zak Jules|CB|67
An\u0131l Ya\u015Far|CB|67
\xD6mer Ceyhan|CB|60
Berhan \u015Eatl\u0131|CB|61
Talha \xDClvan|RB|67
Arda Yavuz|RB|62
Simone Giordano|LB|70
Diabel Ndoye|LB|65
Charles-Andr\xE9 Raux-Yao|DM|69
Chandrel Massanga|DM|69
Ta\u015Fk\u0131n \u0130lter|CM|66
David Costa|CM|69
Hamza Akman|CM|68
Mete Demir|CM|60
Abdelhamid Sabiri|AM|74
Konrad Michalak|RW|70
Lenny Pintor|RW|70
Bilal Boutobba|LW|70
Christ Sadia|LW|65
Ahmed Abdullahi|ST|71
Abdou Khadre Sy|ST|65
Musa Eren Karaka\u015F|ST|60`
};
var ALT = Object.fromEntries(`Wilfried Singo:CB|Ismail Jakobs:LW|Roland Sallai:RW,LW|Kaan Ayhan:DM,RB|Lucas Torreira:CM|Mario Lemina:CM|Lesley Ugochukwu:CM|Gabriel Sara:AM|\u0130lkay G\xFCndo\u011Fan:DM,AM|Aleksey Batrakov:CM|Renato Nhaga:DM|Armando G\xFCner:LW|Leroy San\xE9:LW|Rafael Le\xE3o:ST|Yunus Akg\xFCn:AM,LW|Bar\u0131\u015F Y\u0131lmaz:RW,ST|Nathan Ak\xE9:LB|Jayden Oosterwolde:LB|N\xE9lson Semedo:LB|Mert M\xFCld\xFCr:LB,CB|Ognjen Mimovi\u0107:RW|Archie Brown:LW|Levent Mercan:LW|N'Golo Kant\xE9:CM|\u0130smail Y\xFCksek:CM|Matt\xE9o Guendouzi:DM|Bartu\u011F Elmaz:DM|Marco Asensio:RW,ST|\u0130rfan Kahveci:RW,CM|Mason Greenwood:ST,AM|Kerem Akt\xFCrko\u011Flu:AM,ST|Dorgeles Nene:LW,ST|O\u011Fuz Ayd\u0131n:LW|Amara Diouf:RW|Tiago Djal\xF3:RB|Emirhan Top\xE7u:LB|Yasin \xD6zcan:LB|\xDCmit Akda\u011F:RB|Amir Murillo:RW|Taylan Bulut:RW|R\u0131dvan Y\u0131lmaz:LW|Kassoum Ouattara:LW|Wilfred Ndidi:CM,CB|Salih \xD6zcan:CM|Kartal Y\u0131lmaz:DM|Orkun K\xF6k\xE7\xFC:AM|Fabio Miretti:AM|Junior Olaitan:CM|Leandro Trossard:AM,ST|V\xE1clav \u010Cern\xFD:LW|Milot Rashica:LW|Ernest Poku:RW|Can Kele\u015F:RW|Semih K\u0131l\u0131\xE7soy:LW|Mustafa Hekimo\u011Flu:RW|Chibuike Nwaiwu:RB|Cenk \xD6zkacar:LB|Sidny Lopes Cabral:RB,LW|Mustafa Eskihella\xE7:LW|Fabinho:CB,CM|Batista Mendy:CM,CB|Okay Yoku\u015Flu:CM|Benjamin Bouchouari:DM|Tim Jabol-Folcarelli:DM|Ozan Tufan:RB,RW|Ruslan Malinovskyi:AM|Ernest Mu\xE7i:LW|Cihan \xC7anak:LW|Mohamed Salah:ST|Aral \u015Eim\u015Fir:RW|Noah Saviolo:RW|Richarlison:LW|Onur Bulut:RW|\xD6mer Ali \u015Eahiner:LB|Micha\u0142 Karbownik:RB,CM|Umut G\xFCne\u015F:CM,RB|Olivier Kemen:DM|Jakub Ka\u0142uzi\u0144ski:AM|Berkay \xD6zcan:AM|Abbosbek Fayzullaev:LW,RW|Edin Vi\u0161\u0107a:LW|Yusuf Sar\u0131:LW|Andreas Skov Olsen:AM|Ivan Brni\u0107:RW|Eldor Shomurodov:LW|Umut Bozok:RW|Rayan Raveloson:CM|G\xF6khan G\xFCl:CB|Dia Saba:ST|Ermal Krasniqi:RW|Samuel Ballet:RW|Yira Sor:LW|Gift Orban:LW|Anfernee Dijksteel:CB|Show:CM|Berkan Kutlu:DM|Tayfur Bing\xF6l:RB,LB|Tobias Gulliksen:LW|Makana Baku:LW|Dan Agyei:ST,LW|Rigoberto Rivas:ST,RW|Cl\xE1udio Winck:RW|Mortadha Ben Ouanes:LW|Caf\xFA:CM|Kerem Demirbay:AM|Haris Hajradinovi\u0107:LW|Fousseni Diabat\xE9:RW|Jim Allevinah:ST,LW|Qazim La\xE7i:AM|Dal Vare\u0161anovi\u0107:CM|Ibrahim Olawoyin:CM,RW|Valentin Mih\u0103il\u0103:RW|Ahmed Kutucu:RW,LW|Taylan Antalyal\u0131:CM|Novatus Miroshi:LB,CB|Tino Anjorin:CM|Alexis Antunes:AM|Efkan Bekiro\u011Flu:CM|G\xF6kdeniz Bayrakdar:RW|Malcom Bokele:RB|S\xE9kou Ko\xEFta:LW,RW|Adama Traor\xE9:CM|Peter Etebo:CM|Cheikh Niasse:CM|Tiago Gouveia:RW|Salih U\xE7an:DM|K\xE9vin Rodrigues:LW|Pedro Pereira:LB|Franco Tongya:CM,LW|Metehan Baltac\u0131:DM|Riechedly Bazoer:DM,CM|Enis Bardhi:CM|Pedrinho:RW|Deniz T\xFCr\xFC\xE7:LW,RW|Diogo Gon\xE7alves:LW,AM|Guilherme:LW|Kazeem Olaigbe:RW|Sander Svendsen:ST|Jackson Muleka:RW|Marko Jevtovi\u0107:CM|Morten Bj\xF8rlo:DM|Cengiz \xDCnder:AM|Hrvoje Smol\u010Di\u0107:LB|Mohamed Diomande:DM|Ylber Ramadani:CM|Berat \xD6zdemir:CM|Mame Thiam:LW|Alexandros Kyziridis:RW|Fredy:LW|Festy Ebosele:RW|Elisha Owusu:CM|Lawrence Agyekum:DM|Miguel Cardoso:RW|Mart\xEDn Rodr\xEDguez:RW|Gyrano Kerk:LW|Nariman Akhundzade:ST|Brandon Baiye:CM|Ianis Hagi:CM,RW|Meschak Elia:ST,RW|Hwang Ui-jo:LW|Florent Hadergjonaj:LB|Gaius Makouta:CM|Fidan Aliti:LB|Fatih Aksoy:DM|Ruan:RW|Yusuf \xD6zdemir:LW|Afonso Sousa:CM|Emre K\u0131l\u0131n\xE7:RW,AM|Tanguy Coulibaly:RW|Elayis Tav\u015Fan:LW|Logi T\xF3masson:LW|Igor Drapi\u0144ski:LB|Jaur\xE8s Assoumou:RW|Kacper Koz\u0142owski:CM,LW|Juninho Bacuna:RB,RW|Alexandru Maxim:CM|Deian Sorescu:RW|Sontje Hansen:LW|Halil Dervi\u015Fo\u011Flu:LW|Enver Kula\u0161in:LW|Drissa Camara:CM|Kerim \xC7alhano\u011Flu:LW|Abdelhamid Sabiri:CM|Bilal Boutobba:RW,AM|Lenny Pintor:LW,ST|Konrad Michalak:LW|Charles-Andr\xE9 Raux-Yao:CB`.split("|").map((x) => {
  const [n, l] = x.split(":");
  return [n, l.split(",")];
}));
var BONUS = { "Ruslan Malinovskyi": { dur: 88, uzs: 88 }, "Orkun K\xF6k\xE7\xFC": { dur: 85, uzs: 83 }, "Marco Asensio": { dur: 84, uzs: 87 }, "Alexandru Maxim": { dur: 85 }, "Enis Bardhi": { dur: 86 }, "Leandro Trossard": { bit: 85 }, "Paul Onuachu": { kaf: 94, sic: 86 }, "Vedat Muriqi": { kaf: 91 }, "Victor Osimhen": { kaf: 90, sic: 92 }, "Romelu Lukaku": { guc: 92, kaf: 83 }, "N'Golo Kant\xE9": { cal: 95, day: 88, kap: 89 }, "Lucas Torreira": { cal: 92, kap: 88 }, "Mohamed Salah": { bit: 90, kos: 91 }, "\u0130lkay G\xFCndo\u011Fan": { viz: 88, sog: 88 }, "Bar\u0131\u015F Y\u0131lmaz": { day: 90, cal: 90 }, "Mason Greenwood": { uzs: 87 } };
var PROFILE = {
  //  hız şut pas drb def fiz (genel güce göre fark)
  GK: [0, -2, -10, -1, 1, 0],
  CB: [-9, -32, -9, -14, 3, 4],
  LB: [5, -18, -2, 0, -2, -1],
  RB: [5, -18, -2, 0, -2, -1],
  DM: [-7, -14, 1, -3, 2, 3],
  CM: [-4, -5, 4, 2, -9, -3],
  AM: [-1, 0, 4, 4, -28, -11],
  LW: [7, -1, -2, 5, -34, -10],
  RW: [7, -1, -2, 5, -34, -10],
  ST: [1, 4, -11, -1, -38, 3]
};
var hash = (s) => {
  let h = 2166136261;
  for (const c of s) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
var rng = (seed) => () => {
  seed |= 0;
  seed = seed + 1831565813 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
var PLAYERS = [];
var W4 = { LB: 1, RB: 1, LW: 1, RW: 1 };
var GUESS = { DM: ["CM", 0.8], CM: ["DM", 0.6], AM: ["CM", 0.6], LW: ["RW", 0.65], RW: ["LW", 0.65], LB: ["LW", 0.3], RB: ["RW", 0.3], CB: ["DM", 0.12], ST: ["LW", 0.15] };
function detail(name, pos, o, [h, s, ps, d, f, z], r) {
  const n = (k = 9) => (r() - 0.5) * k, c = (v) => Math.round(Math.max(18, Math.min(95, v))), at = pos in { ST: 1, LW: 1, RW: 1, AM: 1 }, kf = { CB: 2, ST: 0, DM: -7, CM: -13, LB: -12, RB: -12, LW: -20, RW: -20, AM: -20, GK: -40 }[pos];
  const x = pos === "GK" ? { ref: h, ucu: s, elk: o + n(), brb: (h + d) / 2 + n(), yan: d + n(), ayk: ps, yer: f, sog: o + n(12), kps: ps + n(6), ups: ps + n(8), hiz: o * 0.5 + 14 + n(12), guc: z, sic: (z + s) / 2 + n(), cev: h + n(8), bit: 22, uzs: 24, ort: 25, knt: ps - 6, drb: 30, kaf: 30, dur: 28, viz: ps, kos: 22, cal: o - 8, mar: 30, kap: 30, ivm: o * 0.6 + 8, day: o - 8 } : { bit: s + n(5), uzs: s * 0.7 + ps * 0.3 + (pos === "CM" || pos === "AM" ? 3 : pos === "ST" ? -4 : 0) + n(), kps: ps + 2 + n(4), ups: ps - (at ? 5 : 1) + n(), ort: ps + (W4[pos] ? 4 : pos === "CB" || pos === "ST" ? -9 : -3) + n(), knt: d * 0.6 + ps * 0.4 + 2 + n(6), drb: d + n(4), kaf: o + kf + (z - o) * 0.5 + n(12), dur: ps * 0.65 + s * 0.35 - 7 + n(20), viz: ps + (pos === "AM" || pos === "CM" ? 2 : -4) + n(), sog: o + n(13), yer: at ? f * 0.5 + o * 0.4 + n() : f * 0.45 + o * 0.55 + n(7), kos: o + (at ? 2 : pos === "CM" ? -4 : W4[pos] ? -7 : -20) + n(), cal: o + (at ? -5 : 3) + n(16), mar: f + n(5), kap: f + n(5), hiz: h + n(3), ivm: h + n(7), day: o * 0.6 + z * 0.4 + n(12), guc: z + n(5), sic: z * 0.5 + o * 0.5 + kf * 0.25 + n(12), cev: h * 0.5 + d * 0.5 + n(8) };
  for (const k in x) x[k] = c(x[k]);
  return Object.assign(x, BONUS[name] || {});
}
var TYPES = [["GK", (x) => x.ayk - x.ref + 8, "Oyun kuran kaleci"], ["GK", (x) => x.ref - x.ayk - 5, "\xC7izgi kalecisi"], ["CB", (x) => x.kps + x.ups - x.guc - 48, "Oyun kuran stoper"], ["CB", (x) => x.hiz - 66, "S\xFCp\xFCr\xFCc\xFC stoper"], ["CB", (x) => x.kaf - 74, "Hava hakimi"], ["LBRB", (x) => x.ort + x.hiz - x.mar - 72, "H\xFCcumcu bek"], ["LBRB", (x) => x.mar + x.kap - x.ort - 74, "Savunmac\u0131 bek"], ["DM", (x) => x.kap - x.viz + 2, "Top kesici"], ["DM", (x) => x.viz - x.kap + 4, "Derin oyun kurucu"], ["CM", (x) => x.viz - 72, "Oyun kurucu"], ["CM", (x) => (x.day + x.cal) / 2 - 71, "\u0130ki y\xF6nl\xFC orta saha"], ["CM", (x) => x.uzs - 71, "\u015Eut\xF6r orta saha"], ["AM", (x) => x.viz - 74, "On numara"], ["AM", (x) => x.bit - 73, "Gizli forvet"], ["LWRW", (x) => x.hiz - x.ort + 2, "\xC7izgi h\u0131zc\u0131s\u0131"], ["LWRW", (x) => x.bit - x.ort + 4, "\u0130\xE7e kateden kanat"], ["LWRW", (x) => x.ort - x.bit + 3, "Klasik kanat"], ["ST", (x) => x.kaf + x.guc - x.hiz - 74, "Pivot forvet"], ["ST", (x) => x.hiz - x.guc + 2, "Arkaya ko\u015Fan forvet"], ["ST", (x) => x.bit - 74, "Ceza sahas\u0131 golc\xFCs\xFC"]];
for (const [club, txt] of Object.entries(RAW)) for (const line of txt.split("\n")) {
  const [name, pos, o, at] = line.trim().split("|");
  const ovr = +o, r = rng(hash(name + club));
  const a = at ? at.split(",").map(Number) : PROFILE[pos].map((d) => Math.max(22, Math.min(95, Math.round(ovr + d + (r() - 0.5) * 13))));
  const price = Math.max(1, Math.round(1.6 * Math.exp((ovr - 62) * 0.18))), x = detail(name, pos, ovr, a, r), g = GUESS[pos], poss = [pos, ...ALT[name] || (g && r() < g[1] ? [g[0]] : [])];
  const type = TYPES.filter((t) => pos === t[0] || t[0].length > 2 && t[0].includes(pos)).map((t) => [t[1](x), t[2]]).sort((p, q) => q[0] - p[0])[0][1];
  PLAYERS.push({ id: PLAYERS.length, name, club, pos, poss, ovr, a, x, price, type });
}
var P = (id) => PLAYERS[id];
var GROUP = { GK: "GK", LB: "D", CB: "D", RB: "D", DM: "M", CM: "M", AM: "M", LW: "F", RW: "F", ST: "F" };

// src/sim.js
var HX = 52.5;
var HZ = 34;
var TK = 0.05;
var TQ = 0.5;
var TF = 0.14;
var D = 0.1;
var GZ = 3.66;
var FR = 3.4;
var { max, min, abs, exp, sign, PI, sqrt } = Math;
var hypot = (a, b) => sqrt(a * a + b * b);
var cl = (v, a, b) => v < a ? a : v > b ? b : v;
var lerp = (a, b, t) => a + (b - a) * t;
var dist = (a, b) => hypot(a.x - b.x, a.z - b.z);
var FIT = { LB: ["RB", "CB", "LW"], RB: ["LB", "CB", "RW"], CB: ["DM", "LB", "RB"], DM: ["CM", "CB"], CM: ["DM", "AM"], AM: ["CM", "LW", "RW", "ST"], LW: ["RW", "AM", "ST", "LB"], RW: ["LW", "AM", "ST", "RB"], ST: ["LW", "RW", "AM"], GK: [] };
var fit = (p, s) => p.pos === s ? 1 : p.poss.includes(s) ? 0.99 : p.pos === "GK" || s === "GK" ? 0.55 : FIT[p.pos].includes(s) ? 0.95 : 0.85;
var CX = [1, 0.5, -0.5, -1, -0.5, 0.5, 1];
var CZ = [0, 0.866, 0.866, 0, -0.866, -0.866, 0];
var PLAN = [["dik", 1.1], ["kanat", 1.1], ["duvar", 1], ["sabir", 0.8], ["solo", 0.8], ["uzak", 0.6]];
var val = (u, w) => {
  const dg = hypot(HX - u, w * 1.15), k = (u + HX) / 105;
  return 8e-3 + 0.045 * k * k + 0.3 * exp(-dg / 11.5);
};
var HOWS = ["yerden", "uzak", "kafa", "frikik", "penalti", "plase", "asirtma", "gelisine", "vole", "rovasata", "firsat"];
var Sim = class {
  constructor(tac, rand) {
    this.r = rand;
    this.wet = 0;
    this.fr = FR;
    this.n = 0;
    this.half = 1;
    this.T = tac;
    this.P = [];
    this.b = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 };
    this.own = null;
    this.frames = [];
    this.acts = [];
    this.ev = [];
    this.st = { shots: [0, 0], on: [0, 0], xg: [0, 0], pass: [0, 0], ok: [0, 0], foul: [0, 0], cor: [0, 0], pos: [0, 0] };
    for (const s of [0, 1]) for (let i = 0; i < 11; i++) this.P.push(this.mk(s, i, tac[s].lineup[i]));
    this.kickoff(0);
  }
  get t() {
    return this.n * D;
  }
  mk(s, i, id, en = 1) {
    const p = P(id), f = fit(p, this.T[s].slots[i][0]) / 100, q = (k) => p.x[k] * f, gk = i === 0;
    return {
      id,
      s,
      i,
      gk,
      d: s ? -1 : 1,
      bit: q("bit"),
      uzs: q("uzs"),
      ps: q("kps"),
      lp: q("ups"),
      cr: q("ort"),
      ct: q("knt"),
      dr: q("drb"),
      kaf: q("kaf"),
      dur: q("dur"),
      viz: q("viz"),
      sog: q("sog"),
      po: q("yer"),
      kos: q("kos"),
      cal: q("cal"),
      mar: q("mar"),
      kap: q("kap"),
      guc: q("guc"),
      sic: q("sic"),
      cev: q("cev"),
      day: q("day"),
      rf: gk ? p.pos === "GK" ? (p.x.ref + p.x.ucu + p.x.yer) / 300 : 0.25 : 0,
      br: gk && p.pos === "GK" ? p.x.brb / 100 : 0.3,
      yan: gk && p.pos === "GK" ? p.x.yan / 100 : 0.3,
      vm: 6.1 + q("hiz") * 3.1,
      ac: 3.6 + q("ivm") * 2.4,
      en,
      x: 0,
      z: 0,
      vx: 0,
      vz: 0,
      tx: 0,
      tz: 0,
      ef: 0.6,
      think: 0,
      stun: 0,
      run: null,
      lock: 0,
      yc: 0,
      out: false
    };
  }
  setTactic(s, t) {
    this.T[s] = t;
    for (let i = 0; i < 11; i++) {
      const k = s * 11 + i, o = this.P[k];
      if (t.lineup[i] == null) continue;
      const same = this.P.slice(s * 11, s * 11 + 11).find((p) => p.id === t.lineup[i]);
      const q = this.mk(s, i, t.lineup[i], same ? same.en : 1), src = same || o;
      q.yc = same ? same.yc : 0;
      q.out = same ? same.out : false;
      q.x = src.x;
      q.z = src.z;
      if (this.own === src) this.own = q;
      if (this.rec === src) this.rec = q;
      this.nx ??= [];
      this.nx[k] = q;
    }
    for (let k = s * 11; k < s * 11 + 11; k++) if (this.nx?.[k]) this.P[k] = this.nx[k];
    this.nx = null;
    this.mv = null;
    if (this.dead?.tk) this.dead.tk = null;
    if (this.own && !this.P.includes(this.own)) this.own = null;
  }
  act(p, k, t) {
    this.acts.push([this.n, this.P.indexOf(p), k, typeof t === "number" ? t : t ? this.P.indexOf(t) : -1]);
  }
  log(k, s, o = {}) {
    const e = { k, s, n: this.n, t0: this.n, ...o };
    if (o.sh != null) e.pi = this.P.findIndex((p) => p.id === o.sh && p.s === (k === "pen" ? s : s));
    this.ev.push(e);
    return e;
  }
  // ---- duran toplar
  spots(s, f) {
    for (const p of this.P) if (p.s === s && !p.out) {
      const [u, w] = f(p, this.T[s].slots[p.i]);
      p.x = u * p.d;
      p.z = w * p.d;
      p.vx = p.vz = 0;
      p.run = null;
      p.stun = 0;
    }
  }
  kickoff(s) {
    for (const q of [0, 1]) this.spots(q, (p, k) => p.gk ? [-49, 0] : [min(-1.2, -48 + k[2] * 52), k[1] * 27]);
    const a = this.P.filter((p) => p.s === s && !p.gk && !p.out).sort((x, y) => this.T[s].slots[y.i][2] - this.T[s].slots[x.i][2]);
    a[0].x = -0.4 * a[0].d;
    a[0].z = 0;
    if (a[1]) {
      a[1].x = -7 * a[1].d;
      a[1].z = 5;
    }
    this.stop("santra", s, 0, 0, 1.2, a[0]);
    this.ps = s;
    this.chain = this.n;
  }
  stop(k, s, x, z, wait, tk = null) {
    this.own = null;
    this.rec = null;
    this.b = { x, y: 0.11, z, vx: 0, vy: 0, vz: 0 };
    this.dead = { k, s, x, z, at: this.n + wait / D, tk };
    if (this.ps !== s) {
      this.ps = s;
    }
    this.chain = this.n;
    this.P.forEach((p) => {
      p.run = null;
    });
    this.pick = this.shot = null;
  }
  taker(k, s) {
    const L = this.P.filter((p) => p.s === s && !p.out);
    if (k === "aut") return L[0];
    if (k === "korner" || k === "frikik" || k === "penalti") {
      const f = k === "penalti" ? (p) => p.bit + p.sog : (p) => p.dur * 2 + p.cr;
      return L.filter((p) => !p.gk).sort((a, b) => f(b) - f(a))[0];
    }
    return L.filter((p) => !p.gk && (k !== "tac" || true)).sort((a, b) => dist(a, this.b) - dist(b, this.b))[0];
  }
  deadStep() {
    const q = this.dead, b = this.b;
    q.tk ??= this.taker(q.k, q.s);
    const t = q.tk;
    this.shape();
    t.tx = q.x - t.d * (q.k === "penalti" ? 2.2 : 0.5);
    t.tz = q.z;
    t.ef = 0.9;
    if (q.k === "korner") {
      const L = this.P.filter((p) => p.s === q.s && !p.gk && !p.out && p !== t).sort((x, y) => y.kaf - x.kaf), sp = [[46.5, -5], [47, 2.5], [43, -1], [44, 7.5], [40.5, -8], [38, 4], [33, -3]];
      L.forEach((p, i) => {
        const o = sp[i] || [i === 7 ? 18 : -4, i % 2 ? 8 : -8];
        p.tx = o[0] * p.d;
        p.tz = o[1];
        p.ef = 0.8;
      });
      const M = this.P.filter((p) => p.s !== q.s && !p.gk && !p.out).sort((x, y) => y.kaf - x.kaf);
      M.forEach((p, i) => {
        const m = L[i];
        if (i < 7 && m) {
          p.tx = m.tx - p.d * 1;
          p.tz = m.tz * 0.88;
        } else {
          p.tx = -p.d * (i === 7 ? 47 : i === 8 ? 36 : 12) * 1;
          if (i <= 8) p.tz = i === 7 ? sign(b.z) * 3 : 0;
        }
        p.ef = 0.8;
      });
    }
    if (q.k === "frikik" && q.x * t.d > 22) {
      const g = hypot(HX - q.x * t.d, q.z), W = this.P.filter((p) => p.s !== q.s && !p.gk && !p.out).sort((x, y) => dist(x, b) - dist(y, b)).slice(0, 4);
      W.forEach((p, i) => {
        const ux = (HX - q.x * t.d) / g * t.d, uz = -q.z / g;
        p.tx = q.x + ux * 9.15 - uz * (i - 1.5) * 0.65 * t.d;
        p.tz = q.z + uz * 9.15 + ux * (i - 1.5) * 0.65 * t.d;
        p.ef = 0.9;
      });
    }
    if (q.k === "penalti") this.P.forEach((p) => {
      if (!p.gk && p !== t) {
        p.tx = t.d * (34 + p.i % 3);
        p.tz = (p.i - 5.5) * 3 + p.s;
      }
      if (p.gk && p.s !== q.s) {
        p.tx = t.d * 52;
        p.tz = 0;
      }
    });
    if (this.n >= q.at + 60) {
      t.x = t.tx;
      t.z = t.tz;
    }
    if (this.n < q.at || dist(t, b) > (q.k === "penalti" ? 2.8 : 1.3)) return;
    this.dead = null;
    this.own = t;
    b.y = 0.11;
    t.x = q.x - t.d * 0.5;
    t.z = q.z;
    t.think = 0;
    const u = q.x * t.d;
    if (q.k === "penalti") return this.shoot(t, 0.76, "penalti");
    if (q.k === "korner") {
      if (this.r() < 0.2) {
        const m = this.P.filter((m2) => m2.s === t.s && m2 !== t && !m2.gk && !m2.out).sort((x, y) => dist(x, t) - dist(y, t))[0];
        if (m) return this.pass(t, m, m.x, m.z, dist(m, t), 0, "kisa");
      }
      return this.cross(t, true);
    }
    if (q.k === "frikik" && u > 24) {
      const g = hypot(HX - u, q.z);
      if (g < 28 && abs(q.z) < 16) return this.shoot(t, 0.07 * (0.4 + t.dur * 0.85), "frikik");
      if (g < 42) return this.cross(t, true);
    }
    this.decide(t, q.k);
  }
  // ---- yerleşim: hücum ve savunma kurgusu
  shape() {
    const b = this.b, P2 = this.P, n = this.n, at = this.ps, A = P2.slice(at * 11, at * 11 + 11), O = P2.slice((1 - at) * 11, (1 - at) * 11 + 11), d = at ? -1 : 1, T = this.T[at], bu = b.x * d, bw = b.z * d;
    const us = O.map((p) => p.x * d).sort((x, y) => y - x);
    this.off = max(us[1], bu, 0);
    const off = this.off, ment = T.mentality - 2, wide = [0.92, 1.08, 1, 1][T.style], cnt = T.style === 3 && n - this.chain < 90;
    if (n % 5 === 0) for (const p of A) {
      if (p.gk) {
        p.tx = d * cl(bu - 38, -49, -36);
        p.tz = b.z * 0.12;
        p.ef = 0.5;
        continue;
      }
      if (p === this.own || p === this.rec) continue;
      const [ro, sx, sy] = T.slots[p.i], pu = p.x * d;
      let u, w = sx * 31 * wide + bw * 0.16;
      if (p.run) {
        if (n > p.run.til || !this.own && !this.rec) p.run = null;
        else {
          u = p.run.u;
          w = p.run.w;
          if (this.own && pu > off - 0.6) u = min(u, off - 0.5);
          p.tx = u * d;
          p.tz = w * d;
          p.ef = 1;
          continue;
        }
      }
      if (sy < 0.34) {
        const fb = abs(sx) > 0.55;
        u = min(bu - (fb ? 6 : 17), 6 + ment * 3);
        if (fb && ment > -2 && bu > -12 && sx * bw > 0) u = min(bu + 3 + ment * 3, 38);
        u = max(u, -44 + (sy - 0.16) * 50);
        if (!fb) w = sx * 26 + bw * 0.22;
      } else {
        u = bu * 0.66 + (sy - 0.47) * 60 + ment * 2 + (cnt ? 5 : 0);
        if (bu > 24) {
          if (ro === "ST") {
            u = min(off, bu > 38 ? 44.5 : 43);
            w = sx * 12 - sign(bw || 1) * 2.5;
          } else if (sy > 0.58 && abs(sx) > 0.5) {
            if (sx * bw < 0) {
              u = 43;
              w = sx * 12;
            } else {
              u = max(bu - 2, 34);
              w = sx * 29;
            }
          } else if (ro === "AM") {
            u = 38;
            w = sx * 14 + bw * 0.1;
          } else {
            u = min(u, 33);
            w = sx * 24 + bw * 0.2;
          }
        }
      }
      u = min(u, sy > 0.55 ? off - 0.8 : 44);
      let bs = -1e9, bx = u, bz = w;
      for (let k = 0; k < 7; k++) {
        const R = k ? 5.5 : 0, cu = min(u + CX[k] * R, max(off - 0.6, bu)), cw = cl(w + CZ[k] * R, -32.5, 32.5), X = cu * d, Z = cw * d, lx = X - b.x, lz = Z - b.z, l2 = lx * lx + lz * lz + 0.01;
        let mo = 144, lane = 81;
        for (let i = 0; i < 11; i++) {
          const o = O[i], ox = o.x, oz = o.z, q = (ox - X) * (ox - X) + (oz - Z) * (oz - Z);
          if (q < mo) mo = q;
          let s = ((ox - b.x) * lx + (oz - b.z) * lz) / l2;
          s = s < 0.08 ? 0.08 : s > 0.95 ? 0.95 : s;
          const ax = ox - b.x - lx * s, az = oz - b.z - lz * s, q2 = ax * ax + az * az;
          if (q2 < lane) lane = q2;
        }
        mo = sqrt(mo);
        for (let i = 0; i < 11; i++) {
          const m = A[i];
          if (m === p) continue;
          const q = (m.x - X) * (m.x - X) + (m.z - Z) * (m.z - Z);
          if (q < 49) mo -= (7 - sqrt(q)) * 0.7;
        }
        const sc = min(mo, 9) + min(sqrt(lane), 4) * 1.3 - R * 0.25 + (cu - u) * 0.08 - hypot(X - p.x, Z - p.z) * 0.12;
        if (sc > bs) {
          bs = sc;
          bx = cu;
          bz = cw;
        }
      }
      p.tx = bx * d;
      p.tz = bz * d;
      const g = hypot(p.tx - p.x, p.tz - p.z);
      p.ef = g > 14 || cnt && sy > 0.5 ? 0.95 : g > 6 ? 0.74 : 0.5;
      if (this.own && !this.dead && bu > -18 && sy > 0.5 && pu > bu - 12 && pu > off - 16 && this.r() < (ro === "ST" ? 0.06 : 0.036) * (this.pl === "dik" ? 1.7 : 1) * (0.4 + p.kos * 0.85) * (cnt ? 1.6 : 1) * (1 + ment * 0.15)) p.run = { u: min(off + 14, 47), w: cl(p.z * d * 0.62 + (this.r() - 0.5) * 8, -20, 20), til: n + 24 };
    }
    const V = this.T[1 - at], e = -d, bu2 = b.x * e, bw2 = b.z * e, pr = V.press, deep = bu2 < -28;
    let line = cl(bu2 - [21, 17, 13.5][pr], -39, [-12, -2, 7][pr]);
    if (deep) line = max(-44, min(line, bu2 - 5));
    if (bu2 < -40) line = -45.5;
    line = max(line, -46.5);
    if (n % 3 === 0) {
      const F = O.filter((p) => !p.gk && !p.out && p.stun <= 0);
      const tgt = this.own || this.rec || b, lead = this.own ? 0.35 : 0, X = tgt.x + (tgt.vx || 0) * lead, Z = tgt.z + (tgt.vz || 0) * lead;
      const S = F.map((p) => [hypot(p.x - X, p.z - Z) + ((p.x - X) * e > 1 ? 2.5 : 0), p]).sort((x, y) => x[0] - y[0]);
      this.pr = S.slice(0, 1 + (pr === 2 || bu2 < -14 ? 1 : 0) + (pr === 2 && bu2 > -10 ? 1 : 0)).map((q) => q[1]);
    }
    if (n % 5 === 2 || !this.mv) {
      this.mv = 1;
      const used = /* @__PURE__ */ new Set(), th = A.filter((p) => !p.gk && !p.out && p !== this.own), D0 = O.filter((p) => !p.gk && !p.out).sort((x, y) => V.slots[x.i][2] - V.slots[y.i][2]);
      for (const p of O) if (p.gk) {
        const sh = this.shot;
        if (!sh) {
          const g = hypot(bu2 + HX, bw2) + 0.01, o = cl(g * 0.16, 0.8, 5.5) + (bu2 > 0 ? 6 : 0);
          p.tx = e * (-HX + (bu2 + HX) / g * o);
          p.tz = b.z / g * o * 0.95;
          p.ef = 0.75;
          const w = this.own;
          if (w && w.s !== p.s && g < 24 && g > 5 && abs(bw2) < 13 && !D0.some((q) => q.x * e < bu2 - 1 && hypot(q.x - b.x, q.z - b.z) < 9)) {
            p.tx = b.x - (b.x + HX * e) * 0.45;
            p.tz = b.z * 0.55;
            p.ef = 1;
          }
        }
      }
      for (const p of D0) {
        const [ro, sx, sy] = V.slots[p.i];
        let u = line + (sy - 0.19) / 0.67 * (deep ? 17 : 29), w = sx * (deep ? 15.5 : 20) + bw2 * (deep ? 0.36 : 0.44);
        if (V.style === 3 && sy > 0.78) u += 9;
        if (sy < 0.34) u = line + (abs(sx) > 0.55 && sx * bw2 < 0 ? 1 : 0);
        w = cl(w, -30, 30);
        u = min(u, 40);
        let m = null, md = sy < 0.5 ? 11 : 9;
        for (const a of th) if (!used.has(a)) {
          const au = a.x * e, aw = a.z * e, q = hypot(au - u, aw - w) + (au > u + 9 ? 5 : 0);
          if (q < md) {
            md = q;
            m = a;
          }
        }
        if (m) {
          used.add(m);
          const au = (m.x + m.vx * 0.4) * e, aw = (m.z + m.vz * 0.4) * e, k = (deep ? 0.88 : sy < 0.34 ? 0.5 : 0.42) * (0.62 + p.mar * 0.5), gl = hypot(au + HX, aw) + 0.01, off2 = 1.1 + (deep ? 0 : min(4, dist(m, b) * 0.08));
          u = lerp(u, au - (au + HX) / gl * off2, k);
          w = lerp(w, aw - aw / gl * off2, k);
          if (sy < 0.34 && !deep) u = max(u, line - (m.run ? 9 : 2));
        }
        p.tx = max(u, -50) * e;
        p.tz = w * e;
        const g = hypot(p.tx - p.x, p.tz - p.z);
        p.ef = g > 9 || p.x * e > bu2 + 6 && g > 4 ? 0.97 : g > 4 ? 0.76 : 0.5;
      }
    }
    if (this.pr && !this.dead) this.pr.forEach((p, i) => {
      const o = this.own;
      if (!o) return;
      const gx = -HX * e - o.x, gz = -o.z, g = hypot(gx, gz) + 0.01, hold = pr === 0 && bu2 > 14 ? 3.4 : i ? 3.6 : dist(p, o) > 4 ? 1.3 : 0.55;
      p.tx = o.x + o.vx * 0.3 + gx / g * hold;
      p.tz = o.z + o.vz * 0.3 + gz / g * hold + (i ? i % 2 ? 2 : -2 : 0);
      p.ef = hold > 3.5 ? 0.8 : 1;
    });
  }
  // ---- topa en erken yetişme
  chase() {
    const b = this.b, tr = [];
    let { x, y, z, vx, vy, vz } = b;
    for (let k = 0; k < 45; k++) {
      if (y > 0.12 || vy > 0.5) {
        vy -= 0.98;
        y += vy * D;
        if (y < 0.11) {
          y = 0.11;
          vy = vy < -2 ? -vy * 0.45 : 0;
          vx *= 0.72;
          vz *= 0.72;
        }
      } else {
        const v = hypot(vx, vz), q = max(0, v - this.fr * D) / (v || 1);
        vx *= q;
        vz *= q;
      }
      x += vx * D;
      z += vz * D;
      tr.push([x, y, z]);
    }
    this.best = [null, null];
    const bt = [99, 99];
    for (const p of this.P) {
      if (p.stun > 0 || p.out) continue;
      let k = 0;
      for (; k < 45; k++) {
        const [X, Y, Z] = tr[k];
        if (Y > 2.5) continue;
        if (p.gk && abs(X) < 36) continue;
        if (hypot(X - p.x, Z - p.z) < 0.7 + p.vm * 0.92 * max(0, (k + 1) * D - 0.22)) break;
      }
      if (k === 45) k = 60 + dist(p, { x: tr[44][0], z: tr[44][2] });
      p.ck = k;
      if (this.rec === p) k -= 2;
      if (k < bt[p.s]) {
        bt[p.s] = k;
        this.best[p.s] = p;
      }
    }
    for (const p of this.best) if (p) {
      const c = tr[min(44, p.ck | 0)];
      p.tx = c[0];
      p.tz = c[2];
      p.ef = 1;
    }
    if (this.rec && this.rec !== this.best[this.rec.s]) {
      const c = tr[min(44, this.rec.ck | 0)];
      this.rec.tx = c[0];
      this.rec.tz = c[2];
      this.rec.ef = 1;
    }
  }
  // ---- top ayaktayken karar
  near(p) {
    let m = 99, q = null;
    for (const o of this.P) if (o.s !== p.s) {
      const g = dist(o, p);
      if (g < m) {
        m = g;
        q = o;
      }
    }
    return [m, q];
  }
  lane(x, z, X, Z, s, v, air) {
    const lx = X - x, lz = Z - z, L = hypot(lx, lz) + 0.01;
    let mg = 9;
    for (const o of this.P) {
      if (o.s === s) continue;
      let k = ((o.x - x) * lx + (o.z - z) * lz) / L / L;
      if (k < 0) continue;
      k = min(k, 1.04);
      if (air && k > 0.1 && k < 0.82) continue;
      const q = hypot(o.x + o.vx * 0.3 - x - lx * k, o.z + o.vz * 0.3 - z - lz * k) - 0.75 - (o.gk ? 1 : 0), tm = k * L / v, m = q - max(0, tm - 0.28) * o.vm * 0.78;
      if (m < mg) mg = m;
    }
    return 1 / (1 + exp(-(mg + 0.55) * 1.55));
  }
  xg(p) {
    const u = p.x * p.d, w = p.z * p.d, g = hypot(HX - u, w), a = abs(Math.atan2(GZ - w, HX - u) - Math.atan2(-GZ - w, HX - u)), c = 2 * Math.atan(GZ / g);
    let x = 0.3 * exp(-g / 8.8) * min(1, a / c) ** 1.3, bl = 0;
    for (const o of this.P) if (o.s !== p.s && !o.gk) {
      const ox = o.x * p.d - u, oz = o.z * p.d - w, k = (ox * (HX - u) - oz * w) / g / g;
      if (k > 0.02 && k < 0.9) {
        const q = hypot(ox - (HX - u) * k, oz + w * k);
        if (q < 0.7 + k * 2.4) bl++;
      }
    }
    const [n] = this.near(p);
    this.bl = bl;
    return max(4e-3, x * 0.78 ** bl * (n < 1.3 ? 0.7 : n < 2.2 ? 0.86 : 1));
  }
  decide(p, rs) {
    const b = this.b, T = this.T[p.s], r = this.r, u = p.x * p.d, w = p.z * p.d, [pd, po] = this.near(p), here = val(u, w), ment = T.mentality - 2, cnt = T.style === 3 && this.n - this.chain < 90, fwd = 1 + ment * 0.12 + (T.tempo - 1) * 0.1 + (cnt ? 0.28 : 0) + min(2.2, max(0, this.n - this.chain - 110) / 130), ns = 0.011 * (1.5 - p.viz), O = [], pl = this.pl;
    if (this.n - this.plN > 130) this.newPlan(p.s);
    const lose = (x, y) => (val(-x, -y) + 0.016) * (1 - ment * 0.07);
    if (!rs || rs === "frikik") {
      const x = this.xg(p);
      if (HX - u < 31 && x > 0.028) O.push([x * 1.6 * (0.75 + (HX - u > 18 ? p.uzs : p.bit) * 0.35) + (x > 0.1 ? 0.05 : 0) + (p.ft > this.n && x > 0.045 ? 0.09 : 0) + (pl === "uzak" && HX - u > 17 && pd > 1.6 ? 0.035 : 0) + (r() - 0.5) * 0.02, () => this.shoot(p, x, this.howOf(p, HX - u))]);
      const gk = this.P[(1 - p.s) * 11], gd = dist(gk, p);
      if (gd < 5.5 && u > 34 && hypot(HX - u, w) > 5 && gk.stun <= 0) O.push([0.1 + p.dr * 0.12 + (r() - 0.5) * 0.16, () => this.round(p, gk)]);
    }
    for (const m of this.P) {
      if (m.s !== p.s || m === p || m.out) continue;
      const mu0 = m.x * m.d;
      if (mu0 > this.off + 0.15 && u < mu0) continue;
      const g0 = dist(m, p);
      if (g0 < 4 || g0 > 58 || m.gk && (u > 0 || g0 > 38)) continue;
      const tt = 0.25 + g0 / 15, X = cl(m.x + m.vx * tt * 0.7, -51, 51), Z = cl(m.z + m.vz * tt * 0.7, -33, 33), g = hypot(X - p.x, Z - p.z), mu = X * p.d, mw = Z * p.d;
      const [op] = this.near(m);
      const pq = 0.62 + p.ps * 0.42, lq = 0.62 + p.lp * 0.42, gv = (val(mu, mw) - here) * fwd, pv = here + (gv > 0 ? gv : gv * 0.75), opn = min(op, 8) * 16e-4 + (op < 1.8 ? -0.012 : 0);
      if (g < 34) {
        const v = Math.sqrt(36 + 2 * this.fr * g), q = this.lane(p.x, p.z, X, Z, p.s, v * 0.8) * min(1, pq + 0.12 - g * 3e-3) * (pd < 1.5 ? 0.9 : 1);
        O.push([q * (pv + opn) - (1 - q) * lose((u + mu) / 2, (w + mw) / 2) + (T.style === 0 ? g < 18 ? 5e-3 : -2e-3 : 0) + (pl === "sabir" && g < 18 ? 6e-3 : pl === "kanat" && abs(mw) > 19 && u < 34 ? 9e-3 : pl === "duvar" && m === this.lp && this.n - this.lpN < 34 ? 0.03 : 0) + (u > 40 && abs(w) > 6 && mu < u - 1 && mu > 34 && abs(mw) < 11 ? pl === "kanat" ? 0.05 : 0.11 : 0) + (T.style === 1 && abs(mw) > 19 ? 6e-3 : 0) + (r() - 0.5) * ns * 2, () => this.pass(p, m, X, Z, g, 0, u > 40 && abs(w) > 6 && mu < u - 1 && mu > 34 && abs(mw) < 11 ? "geri" : m === this.lp && this.n - this.lpN < 34 && mu > u + 2 ? "duvar" : null)]);
      }
      if (g > 20) {
        const q = this.lane(p.x, p.z, X, Z, p.s, 17, 1) * min(0.93, lq - 0.05 - g * 45e-4);
        O.push([q * (pv + opn) - (1 - q) * lose(mu, mw) * 0.75 + (T.style === 2 ? mu > u + 15 ? 9e-3 : 0 : -0.011) + (T.style === 1 && abs(mw) > 20 && w * mw < 0 ? 7e-3 : 0) + (r() - 0.5) * ns * 2, () => this.pass(p, m, X, Z, g, 1)]);
      }
      if (m.run && mu0 > u - 4 && !rs) for (const L of [8, 13]) {
        const ru = min(47, mu0 + L), rw = lerp(m.z * m.d, m.run.w, 0.55), TX = ru * p.d, TZ = rw * p.d, g2 = hypot(TX - p.x, TZ - p.z);
        if (g2 > 36) continue;
        const mine = hypot(TX - m.x, TZ - m.z) / (m.vm * 0.95);
        let th = 99;
        for (const o of this.P) if (o.s !== p.s) {
          const q2 = hypot(TX - o.x, TZ - o.z) / (o.vm * 0.95) + (o.gk ? 0.5 : 0.3);
          if (q2 < th) th = q2;
        }
        const q = this.lane(p.x, p.z, TX, TZ, p.s, 13) * cl(0.68 + (th - mine) * 0.5, 0.06, 0.96) * (0.6 + p.viz * 0.45);
        O.push([q * (here + (val(ru, rw) - here) * fwd + (pl === "dik" ? 0.06 : 0.04)) - (1 - q) * lose(ru, rw) * 0.8 + (r() - 0.5) * ns * 2, () => this.pass(p, m, TX, TZ, g2, 2)]);
      }
    }
    if (!rs) {
      if (u > 30 && abs(w) > 14) O.push([0.052 + (T.style === 1 ? 0.025 : 0) + (pl === "kanat" ? 0.02 : -0.02) + (abs(w) < 22 && u > 42 ? 0.02 : 0) + p.cr * 0.025 + (r() - 0.5) * 0.03, () => this.cross(p)]);
      let bd = -1, ba = 0;
      for (let k = -3; k <= 3; k++) {
        const a = k * 0.5 + (abs(w) > 26 && k * w > 0 ? -k * 0.5 : 0) - (u > 26 ? Math.atan2(w, HX - u) * 0.8 : 0), X = u + Math.cos(a) * 7, Z = w + Math.sin(a) * 7;
        if (abs(Z) > 32.5 || X > 51) continue;
        let mo = 9;
        for (const o of this.P) if (o.s !== p.s) {
          const q2 = hypot(o.x * p.d - X, o.z * p.d - Z), q22 = hypot(o.x * p.d - (X + u) / 2, o.z * p.d - (Z + w) / 2);
          mo = min(mo, q2, q22 + 0.8);
        }
        const q = cl(0.36 + mo * 0.088 + (p.dr * 0.7 + p.cev * 0.3 - 0.7) * 0.5, 0.1, 0.975), s = q * (here + (val(X, Z) - here) * fwd) - (1 - q) * lose(X, Z);
        if (s > bd) {
          bd = s;
          ba = a;
        }
      }
      O.push([bd + (pl === "solo" ? 9e-3 : 0) + (pd > 5 ? 6e-3 : -4e-3) - (T.tempo - 1) * 2e-3 + (r() - 0.5) * ns, () => {
        const c = Math.cos(ba), s = Math.sin(ba);
        p.tx = cl(p.x + c * 9 * p.d, -51.5, 51.5);
        p.tz = cl(p.z + s * 9 * p.d, -33, 33);
        p.ef = 0.92;
        p.think = 7 + r() * 6 | 0;
      }]);
      if (u < -30 && pd < 2.2) O.push([-4e-3, () => this.clear(p)]);
    }
    let best = null;
    for (const o of O) if (!best || o[0] > best[0]) best = o;
    best ? best[1]() : this.clear(p);
  }
  let(p, vx, vy, vz, k, t) {
    const b = this.b;
    b.cx = b.cz = 0;
    this.own = null;
    b.vx = vx;
    b.vy = vy;
    b.vz = vz;
    b.y = max(b.y, 0.11);
    p.lock = 5;
    this.lt = p;
    this.act(p, k, t);
  }
  howOf(p, g) {
    const r = this.r, gk = this.P[(1 - p.s) * 11], out = HX - abs(gk.x), n = this.n;
    if (this.lt === gk && n - (this.svN || -99) < 40) return "firsat";
    if (g > 19) return "uzak";
    if (out > 2 && g > 6 && r() < 0.12 + p.dur * 0.3) return "asirtma";
    if (n - (this.recN || -99) < 9) return "gelisine";
    return p.sog * 0.6 + r() * 0.8 > 0.95 ? "plase" : "yerden";
  }
  round(p, gk) {
    const r = this.r;
    if (r() < 0.28 + p.dr * 0.45 - gk.br * 0.3) {
      this.act(p, "calim", gk);
      gk.stun = 13;
      p.think = 5;
      p.tx = (HX - 4) * p.d;
      p.tz = p.z + (p.z > gk.z ? 3 : -3);
      p.ef = 1;
    } else {
      this.act(gk, "ayak");
      this.svN = this.n;
      this.take(gk);
    }
  }
  pass(p, m, X, Z, g, ty, kd) {
    this.lp = p;
    this.lpN = this.n;
    const r = this.r, [pd] = this.near(p), er = (1.12 - (ty === 1 ? p.lp : p.ps)) * (0.08 + (pd < 1.6 ? 0.06 : 0) + (ty ? 0.02 : 0)) * (r() + r() - 1), a = Math.atan2(Z - p.z, X - p.x) + er;
    this.st.pass[p.s]++;
    this.pick = { p, m, off: m.x * m.d > this.off + 0.3 };
    this.rec = m;
    m.run = ty === 2 ? null : m.run;
    if (ty === 1) {
      const T = 0.95 + g / 27, v = g / T * (1 + (r() - 0.5) * 0.12 * (1.2 - p.lp));
      this.let(p, Math.cos(a) * v, 9.8 * T / 2, Math.sin(a) * v, "uzun", m);
    } else {
      const v = Math.sqrt((ty === 2 ? 9 : 34) + 2 * this.fr * g) * (1 + (r() - 0.5) * 0.1);
      this.let(p, Math.cos(a) * v, 0, Math.sin(a) * v, ty === 2 ? "ara" : kd || "pas", m);
      if (!p.gk && g < 17 && p.x * p.d > -15 && (m.x - p.x) * p.d > -4 && r() < (this.pl === "duvar" ? 0.75 : 0.3) * (0.4 + p.kos * 0.8)) p.run = { u: min(p.x * p.d + 16, 47), w: cl(p.z * p.d + (r() - 0.5) * 10, -30, 30), til: this.n + 26 };
    }
  }
  cross(p, set) {
    const r = this.r, L = this.P.filter((m2) => m2.s === p.s && m2 !== p && !m2.gk && !m2.out && m2.x * m2.d > 36 && abs(m2.z) < 13 && (set || m2.x * m2.d < this.off + 0.3));
    const m = L.map((m2) => [m2.kaf + r() * 0.9, m2]).sort((a2, b) => b[0] - a2[0])[0]?.[1];
    const X = m ? m.x + m.vx * 0.6 : 43 * p.d, Z = m ? m.z + m.vz * 0.6 : 0, e = (1.15 - (set ? p.dur : p.cr)) * 9, tx2 = X + (r() - 0.5) * e, tz = Z + (r() - 0.5) * e, g = hypot(tx2 - p.x, tz - p.z), T = 0.72 + g / 31, a = Math.atan2(tz - p.z, tx2 - p.x), v = g / T;
    this.st.pass[p.s]++;
    this.pick = { p, m: m || p, off: false };
    this.rec = m || null;
    this.let(p, Math.cos(a) * v, (9.8 * T * T / 2 + 1.9) / T, Math.sin(a) * v, set ? "korner" : "orta", m);
  }
  clear(p, head) {
    const r = this.r, a = (r() - 0.5) * 1.5, v = head ? 12 + r() * 3 : 19 + r() * 6;
    this.rec = null;
    this.pick = null;
    this.let(p, Math.cos(a) * v * p.d, head ? 5 : 9 + r() * 3, Math.sin(a) * v, head ? "kafa" : "uzun");
  }
  shoot(p, x, how) {
    const r = this.r, b = this.b, O = 1 - p.s, gk = this.P[O * 11], g0 = hypot(HX - p.x * p.d, p.z), e = how === "penalti", pg = min(0.93, x * (how === "kafa" ? 0.42 + p.kaf * 0.8 : 0.25 + (how === "uzak" ? p.uzs : how === "frikik" ? p.dur : p.bit) * 0.82 + p.sog * 0.15) * (1.62 - (g0 < 11 ? gk.rf * 0.5 + gk.br * 0.28 : gk.rf * 0.78)) * (e ? 1 : 0.92) * (gk.stun > 3 ? 2.4 : 1) * ({ firsat: 1.15, asirtma: 1.1, vole: 0.9, rovasata: 0.8 }[how] || 1)), bk = e ? 0 : min(0.55, 0.07 + (this.bl || 0) * 0.17), q = r(), g = hypot(HX - p.x * p.d, p.z);
    const as = this.pick?.m === p && this.n - (this.recN || 0) < 90 ? this.pick.p.id : null, k = q < pg ? "gol" : q < pg + (1 - pg) * bk ? "blok" : q < pg + (1 - pg) * (bk + (1 - bk) * 0.33) ? "kurtaris" : q < pg + (1 - pg) * (bk + (1 - bk) * 0.365) ? "direk" : "aut";
    const sd = r() < 0.5 ? -1 : 1;
    let gz = sd * (1.5 + r() * 1.9), gy = r() < 0.55 ? 0.2 + r() * 0.5 : 1 + r() * 1.2;
    if (k === "kurtaris") {
      gz = sd * r() * 3;
      gy = 0.2 + r() * 1.8;
    }
    if (k === "direk") {
      gz = sd * 3.72;
    }
    if (k === "aut") {
      if (r() < 0.45) {
        gy = 2.9 + r() * 3;
        gz *= 1.2;
      } else gz = sd * (4.3 + r() * 4);
    }
    this.st.shots[p.s]++;
    this.st.xg[p.s] += x;
    if (k === "gol" || k === "kurtaris") this.st.on[p.s]++;
    if (k === "gol" && how === "plase") gy = 0.2 + r() * 0.4;
    if (k === "gol" && how === "asirtma") {
      gy = 1.4 + r() * 0.7;
      gz *= 0.5;
    }
    const v = how === "kafa" ? 15 + r() * 3 : e ? 25 : how === "asirtma" ? 12.5 : how === "plase" ? 19 + r() * 2 : 22 + p.uzs * 8 * (g > 12 ? 1 : 0.7), T = max(0.12, (g - 0.4) / v), gx = HX * p.d;
    const ev = this.log(k, p.s, { pl: this.pl, sh: p.id, as: e || how === "frikik" ? null : as, how, gk: gk.id, xg: x, id: ++this.sid || (this.sid = 1) });
    this.shot = { p, k, gk, end: this.n + T / D, gz, gy, ev, T: T / D };
    this.rec = null;
    this.let(p, (gx - b.x) / T, (gy - b.y + 4.9 * T * T) / T, (gz - b.z) / T, how === "kafa" ? "kafa" : "sut", HOWS.indexOf(how));
    p.lock = 12;
    if (how !== "kafa" && !e && T > 0.45 && k !== "blok") {
      const c = (r() < 0.5 ? -1 : 1) * (how === "frikik" ? 9 : 5) * (0.5 + r());
      b.cz = c;
      b.vz -= c * (T + D) / 2;
    }
    if (k === "blok") {
      let o = null, m = 9;
      for (const z of this.P) if (z.s === O && !z.gk && !z.out) {
        const h = dist(z, p);
        if (h < m && (z.x - p.x) * p.d > -0.5) {
          m = h;
          o = z;
        }
      }
      this.shot.blk = o;
      this.shot.end = this.n + max(1, m / v / D);
    }
    const wd = T > 0.3 ? 1 : 0.6;
    gk.gd = k === "gol" ? e && r() < 0.6 ? -sd * 2.6 : gz * 0.55 * wd : k === "kurtaris" ? gz : gz * 0.6;
    if (abs(gk.gd - gk.z) > 0.7) {
      this.act(gk, gk.gd - gk.z > 0 ? "dalP" : "dalN", Math.round(T / D));
    } else if (k === "kurtaris") this.act(gk, "hazir", Math.round(T / D));
  }
  shotEnd() {
    const h = this.shot, b = this.b, r = this.r, d = h.p.d, O = 1 - h.p.s;
    this.shot = null;
    h.ev.n = this.n;
    if (h.k === "gol") {
      h.ev.n = this.n;
      b.vx *= 0.25;
      b.vz *= 0.3;
      b.vy = 0;
      this.goal = { s: h.p.s, p: h.p, til: this.n + 50, v: r() * 4 | 0 };
      return;
    }
    if (h.k === "blok") {
      b.vx = -b.vx * 0.15 + (r() - 0.5) * 8;
      b.vz = (r() - 0.5) * 11;
      b.vy = 1.5 + r() * 2.5;
      if (h.blk) {
        h.blk.lock = 3;
        this.act(h.blk, "blok");
      }
      if (r() < 0.5) {
        b.vx = abs(b.vx) * d + 6 * d;
        b.vz = sign(b.z || 1) * 9;
        this.lt = h.blk || h.gk;
      }
      return;
    }
    if (h.k === "direk") {
      b.vx = -d * (7 + r() * 6);
      b.vz = (r() - 0.5) * 12;
      b.vy = 1;
      return;
    }
    if (h.k === "kurtaris") {
      this.lt = h.gk;
      this.svN = this.n;
      const hold = r() < 0.48;
      this.act(h.gk, hold ? "tut" : h.gy > 1.2 ? "yumruk" : abs(h.gz - h.gk.z) < 1 ? "ayak" : "celme");
      if (hold) {
        this.own = h.gk;
        h.gk.think = 18;
        h.gk.x = b.x - d * 0.3;
        h.gk.z = b.z;
        h.gk.vx = h.gk.vz = 0;
        this.turn(h.gk);
      } else {
        b.vx = r() < 0.72 ? d * 6 : -d * (3 + r() * 5);
        b.vz = sign(b.z || 1) * (7 + r() * 6);
        b.vy = 2;
        h.gk.stun = 9;
      }
    }
  }
  newPlan(s) {
    const y = this.T[s].style, W = PLAN.map(([k, w]) => w * (k === ["sabir", "kanat", "dik", "dik"][y] ? 1.9 : 1) * (k === this.pl ? 0.25 : 1));
    let q = this.r() * W.reduce((a, b) => a + b), i = 0;
    while (i < 5 && (q -= W[i]) > 0) i++;
    this.pl = PLAN[i][0];
    this.plN = this.n;
  }
  turn(p) {
    if (this.ps !== p.s) {
      this.newPlan(p.s);
      this.ps = p.s;
      this.chain = this.n;
      this.mv = null;
      this.P.forEach((q) => q.run = null);
    }
  }
  take(p) {
    const b = this.b, k = this.pick;
    if (k && p.s === k.p.s && p !== k.p) {
      if (k.off && p === k.m) {
        this.log("ofsayt", p.s, { sh: p.id });
        return this.stop("frikik", 1 - p.s, cl(p.x, -48, 48), p.z, 14);
      }
      this.st.ok[p.s]++;
      if (p !== k.m) this.pick = { p: k.p, m: p };
      this.recN = this.n;
    } else if (k && p.s !== k.p.s) {
      this.pick = null;
      if (!p.gk) this.act(p, "kes", k.p);
    }
    const same = this.ps === p.s;
    this.turn(p);
    const bv = hypot(b.vx, b.vz);
    this.own = p;
    this.rec = null;
    p.run = null;
    b.y = 0.11;
    b.vy = 0;
    b.cx = b.cz = 0;
    if (!p.gk) this.act(p, "kon");
    const T = this.T[p.s], [pd] = this.near(p);
    p.think = p.gk ? 14 : max(1, 11 + (1 - p.ct) * 8 + this.r() * 15 - (T.tempo - 1) * 2.5 - (pd < 3 ? 3 : 0) + (same ? 0 : 2) | 0);
    p.tx = p.x + p.d * 3;
    p.tz = p.z;
    p.ef = 0.55;
    const g = hypot(HX - p.x * p.d, p.z);
    if (!p.gk && g < 17) {
      p.ft = this.r() < 0.5 ? this.n + 4 : 0;
      p.think = p.ft ? 1 : 2 + this.r() * 7 | 0;
    } else if (!p.gk && bv > 9 && this.r() < bv / 16 * (1.02 - p.ct) * (this.wet ? 0.36 : 0.22)) {
      const a = Math.atan2(b.vz, b.vx) + (this.r() - 0.5) * 1.6, v = 3 + this.r() * 3;
      this.own = null;
      this.rec = p;
      b.vx = Math.cos(a) * v;
      b.vz = Math.sin(a) * v;
      this.lt = p;
      p.lock = 2;
    }
  }
  aerial(L) {
    const r = this.r, b = this.b;
    let w = null, m = -1;
    for (const p of L) {
      const s = (p.kaf * 0.5 + p.sic * 0.4 + p.guc * 0.25 + (p.gk ? p.yan : 0)) * (0.55 + r() * 0.9) * (p === this.rec ? 1.06 : 1) * (p.x * p.d < 0 ? 1.22 : 1);
      if (s > m) {
        m = s;
        w = p;
      }
    }
    const u = w.x * w.d, g = hypot(HX - u, w.z);
    L.forEach((p) => {
      if (p !== w) p.lock = 5;
    });
    if (w.gk) {
      this.take(w);
      this.act(w, "tut");
      return;
    }
    this.turnSoft(w);
    if (g < 15 && u > 36) {
      if (this.pick?.p.s === w.s) {
        this.st.ok[w.s]++;
        this.pick = { p: this.pick.p, m: w };
        this.recN = this.n;
      }
      const x = 0.4 * exp(-g / 7) * (L.some((p) => p.s !== w.s) ? 0.72 : 1);
      this.bl = 0;
      const vo = !L.some((p) => p.s !== w.s) && b.y < 1.9 && r() < 0.55;
      return this.shoot(w, max(0.01, x), vo ? r() < 0.1 ? "rovasata" : "vole" : "kafa");
    }
    if (u < -22) {
      if (u < -40 && r() < 0.3) {
        this.rec = this.pick = null;
        return this.let(w, -w.d * 9, 4, sign(w.z || 1) * 5, "kafa");
      }
      return this.clear(w, 1);
    }
    let t = null, bs = -9;
    for (const q of this.P) if (q.s === w.s && q !== w && !q.gk && q.x * q.d < this.off - 0.2) {
      const h2 = dist(q, w), [o] = this.near(q), s = -abs(h2 - 9) * 0.3 + min(o, 6) * 0.5 + (q.x - w.x) * w.d * 0.06;
      if (h2 > 3 && s > bs) {
        bs = s;
        t = q;
      }
    }
    if (!t) return this.clear(w, 1);
    if (this.pick?.p.s === w.s) this.st.ok[w.s]++;
    this.st.pass[w.s]++;
    const h = dist(t, w), T2 = 0.5 + h / 18;
    this.pick = { p: w, m: t, off: t.x * t.d > this.off + 0.4 };
    this.rec = t;
    const e = (r() - 0.5) * 3;
    this.let(w, (t.x + e - w.x) / T2, 0.5, (t.z + e - w.z) / T2, "kafa");
  }
  rain() {
    this.wet = 1;
    this.fr = 2.75;
  }
  // ıslak zeminde top kayar, kontrol zorlaşır
  turnSoft(p) {
    if (this.ps !== p.s) {
      this.turn(p);
    }
  }
  off1(p) {
    p.out = true;
    p.x = p.tx = p.d * 52;
    p.z = p.tz = 60;
    p.vx = p.vz = 0;
    p.run = null;
  }
  // ---- 0,1 saniyelik adım
  step() {
    const b = this.b, P2 = this.P, r = this.r;
    this.n++;
    if (this.goal) {
      const G = this.goal;
      if (this.n > G.til) {
        this.goal = null;
        this.kickoff(1 - G.s);
      } else {
        P2.forEach((p) => {
          if (p.s === G.s && !p.gk) {
            const [cx, z] = [[40, 27], [46, -28], [2, 30], [20, 6]][G.v], c = cx * p.d;
            if (p === G.p) {
              p.tx = c + 6 * p.d;
              p.tz = z + 3;
              p.ef = 0.85;
            } else {
              p.tx = c + 5 * p.d - p.i % 4 * 1.5 * p.d;
              p.tz = z + 1.5 - (p.i / 4 | 0) * 1.4;
              p.ef = 0.8;
            }
          } else {
            p.tx = p.x + p.d * -2;
            p.tz = p.z;
            p.ef = 0.25;
          }
        });
        b.vx *= 0.8;
        b.vz *= 0.8;
        b.y = max(0.11, b.y - 0.2);
        b.x += b.vx * D;
        b.z += b.vz * D;
        b.x = cl(b.x, -54.2, 54.2);
        this.move();
        this.rec1();
        return;
      }
    }
    if (this.dead) {
      this.deadStep();
      this.move();
      this.rec1();
      return;
    }
    this.st.pos[this.ps]++;
    this.shape();
    const o = this.own;
    if (!o) {
      if (this.shot) {
        const g = this.shot.gk;
        g.tx = (HX - 0.7) * -g.d;
        g.tz = g.gd;
        g.ef = 1;
      } else if (this.n % 2 === 0 || !this.best) this.chase();
      if (!this.shot && this.best) {
        for (const p of this.best) if (p && p.cx) {
        }
      }
      const h = b.y > 0.12 || b.vy > 0.5;
      if (b.cx || b.cz) {
        b.vx += (b.cx || 0) * D;
        b.vz += (b.cz || 0) * D;
      }
      if (h) b.vy -= 0.98;
      else {
        const v = hypot(b.vx, b.vz), q = max(0, v - this.fr * D) / (v || 1);
        b.vx *= q;
        b.vz *= q;
      }
      const ox = b.x, oz = b.z;
      b.x += b.vx * D;
      b.z += b.vz * D;
      b.y += b.vy * D;
      if (b.y < 0.11) {
        b.y = 0.11;
        b.vy = b.vy < -2 ? -b.vy * 0.45 : 0;
        if (!this.shot) {
          b.vx *= 0.72;
          b.vz *= 0.72;
        }
      }
      if (this.shot) {
        if (this.n >= this.shot.end) {
          const s = this.shot;
          if (s.k !== "blok") {
            b.x = (HX - (s.k === "gol" ? -0.4 : s.k === "aut" ? 0 : 0.5)) * s.p.d;
            b.z = s.gz;
            b.y = s.gy;
          }
          this.shotEnd();
        }
      } else {
        const v = hypot(b.vx, b.vz), L = [];
        for (const p of P2) {
          if (p.lock > 0 || p.stun > 0) continue;
          const sx = b.x - ox, sz = b.z - oz, k = cl(((p.x - ox) * sx + (p.z - oz) * sz) / (sx * sx + sz * sz + 1e-6), 0, 1), q = hypot(ox + sx * k - p.x, oz + sz * k - p.z), gk = p.gk && abs(p.x) > 36;
          if (b.y < 1.15 ? q < (gk ? 1.6 : 1) : b.y < (gk ? 3 : 2.55) && q < 1.25) L.push([q, p]);
        }
        if (L.length) {
          if (b.y >= 1.15) {
            if (b.vy < 1) this.aerial(L.map((x) => x[1]));
          } else {
            L.sort((x, y) => x[0] - y[0]);
            for (const [, p] of L) {
              const c = p === this.rec ? 1.32 - v / 42 : p.gk ? 0.95 : (p.s === this.lt?.s ? 1.1 : 0.8) - v / 27;
              if (r() < c * (0.8 + p.ct * 0.25)) {
                this.take(p);
                break;
              } else p.lock = 3;
            }
          }
        }
      }
    } else {
      const sp = hypot(o.vx, o.vz), a = sp > 0.8 ? Math.atan2(o.vz, o.vx) : o.d > 0 ? 0 : PI;
      o.tp = (o.tp || 0) + sp * D / (1.5 + sp * 0.32);
      if (o.tp >= 1) {
        o.tp -= 1;
        o.sd = -(o.sd || 1);
        if (sp > 2.5) this.act(o, "dok");
      }
      const of = 0.5 + sp * 0.15 * Math.sin(PI * o.tp) * (1.25 - o.ct * 0.35), sd = (o.sd || 1) * 0.16;
      b.x = lerp(b.x, o.x + Math.cos(a) * of - Math.sin(a) * sd, 0.72);
      b.z = lerp(b.z, o.z + Math.sin(a) * of + Math.cos(a) * sd, 0.72);
      b.y = 0.11;
      if (--o.think <= 0) {
        o.think = 3;
        this.decide(o);
      }
      if (this.own === o && !o.gk) {
        for (const p of this.pr || []) if (p.s !== o.s && p.stun <= 0 && this.own === o) {
          const g = dist(p, b);
          if (g < 1.7 && r() < TK) {
            const q = TQ * (p.kap / (o.dr * 0.75 + o.guc * 0.25)) ** 1.7 * (0.75 + p.guc * 0.3), z = r();
            if (z < q) {
              this.act(p, "kap", o);
              if (r() < 0.62) {
                o.stun = 5;
                this.pick = null;
                this.take(p);
              } else {
                this.own = null;
                this.lt = p;
                this.pick = null;
                this.rec = null;
                const A = r() * 6.3;
                b.vx = Math.cos(A) * 6;
                b.vz = Math.sin(A) * 6;
                o.lock = 4;
                p.lock = 2;
              }
            } else if (z < q + TF) {
              const box = o.x * o.d > HX - 16.5 && abs(o.z) < 20.2;
              if (!box || r() < 0.1) {
                this.st.foul[p.s]++;
                o.stun = 4;
                this.act(p, "faul", o);
                const bad = r(), last = o.x * o.d > 25 && !P2.some((q2) => q2.s === p.s && !q2.gk && q2 !== p && q2.x * o.d > o.x * o.d);
                if (last && bad < 0.07 || bad < 8e-4) {
                  p.yc = 9;
                } else if (bad < 0.15 * (1.35 - p.sog * 0.5) * (p.yc ? 0.16 : 1)) p.yc++;
                else p.yc += 0;
                if (p.yc >= 2) {
                  this.log("kirmizi", p.s, { sh: p.id, iki: p.yc < 9 });
                  this.off1(p);
                } else if (p.yc === 1 && !p.yl) {
                  p.yl = 1;
                  this.log("sari", p.s, { sh: p.id });
                }
                if (box) {
                  this.log("pen", o.s, { sh: o.id });
                  this.penN = this.n;
                  this.stop("penalti", o.s, (HX - 11) * o.d, 0, 12);
                } else this.stop("frikik", o.s, o.x, o.z, 20 + (o.x * o.d > 24 ? 14 : 0));
                return this.rec1();
              }
            } else {
              p.stun = 5 + r() * 6;
              const ca = Math.atan2(o.vz, o.vx) + ((p.x - o.x) * -o.vz + (p.z - o.z) * o.vx > 0 ? -1 : 1) * (0.55 + r() * 0.5), v = max(hypot(o.vx, o.vz) * 0.8, 2.6);
              o.vx = Math.cos(ca) * v;
              o.vz = Math.sin(ca) * v;
              o.tx = cl(o.x + Math.cos(ca) * 5 + o.d * 3, -51.5, 51.5);
              o.tz = cl(o.z + Math.sin(ca) * 5, -33, 33);
              o.ef = 1;
              o.think = max(o.think, 3);
              const fl = o.dr * 0.7 + r() * 0.55;
              this.act(o, fl > 0.98 ? ["bacak", "spin", "bas"][r() * 3 | 0] : hypot(o.vx, o.vz) > 5.5 ? "hiz" : "calim", p);
            }
          }
        }
      }
    }
    this.move();
    if (!this.own && !this.dead && !this.goal && !this.shot) {
      if (abs(b.x) > HX) {
        const s = b.x > 0 ? 0 : 1, L = this.lt?.s;
        if (L === s) this.stop("aut", 1 - s, (b.x > 0 ? 1 : -1) * 47, 5 * sign(b.z), 24);
        else {
          this.st.cor[s]++;
          this.stop("korner", s, (b.x > 0 ? 1 : -1) * 52, 33.6 * sign(b.z || 1), 26);
        }
      } else if (abs(b.z) > HZ) this.stop("tac", this.lt ? 1 - this.lt.s : 0, cl(b.x, -50, 50), 33.8 * sign(b.z), 14);
    }
    this.rec1();
  }
  move() {
    const { P: P2, own } = this;
    for (const p of P2) {
      if (p.out) {
        p.x = p.d * 52;
        p.z = 60;
        continue;
      }
      if (p.lock > 0) p.lock--;
      if (p.stun > 0) {
        p.stun--;
        p.vx *= 0.72;
        p.vz *= 0.72;
      } else {
        const dx = p.tx - p.x, dz = p.tz - p.z, g = hypot(dx, dz), v2 = min(p.vm * (0.78 + 0.22 * p.en) * p.ef * (p === own ? 0.79 : 1), g * 1.7), ax = (g > 0.05 ? dx / g * v2 : 0) - p.vx, az = (g > 0.05 ? dz / g * v2 : 0) - p.vz, a = hypot(ax, az), m = p.ac * D * (a > 0 ? 1.25 : 1);
        const k = a > m ? m / a : 1;
        p.vx += ax * k;
        p.vz += az * k;
      }
      const v = hypot(p.vx, p.vz);
      p.x = cl(p.x + p.vx * D, -53.5, 53.5);
      p.z = cl(p.z + p.vz * D, -35, 35);
      p.en = max(0.25, p.en - (42e-7 + max(0, v - 3) * 48e-7) * (1.6 - p.day * 0.85) * 2);
    }
    if (this.n % 2) for (let i = 0; i < 22; i++) for (let j = i + 1; j < 22; j++) {
      const A = P2[i], B = P2[j], dx = B.x - A.x;
      if (dx > 1 || dx < -1) continue;
      const dz = B.z - A.z, g = hypot(dx, dz);
      if (g < 1 && g > 1e-3) {
        const q = (1 - g) / 2 / g;
        A.x -= dx * q;
        A.z -= dz * q;
        B.x += dx * q;
        B.z += dz * q;
      }
    }
  }
  rec1() {
    const f = new Int16Array(47);
    this.P.forEach((p, i) => {
      f[i * 2] = p.x * 20;
      f[i * 2 + 1] = p.z * 20;
    });
    f[44] = this.b.x * 20;
    f[45] = this.b.y * 20;
    f[46] = this.b.z * 20;
    this.frames.push([this.n, f, this.dead ? 1 : 0]);
    if (this.frames.length > (this.cap || 420)) {
      this.frames.splice(0, this.frames.length - 260);
      const o = this.frames[0][0];
      this.acts = this.acts.filter((a) => a[0] >= o);
    }
  }
  secondHalf() {
    this.half = 2;
    this.h2 = this.n;
    this.own = this.goal = this.shot = null;
    this.P.forEach((p) => p.en = min(1, p.en + 0.08));
    this.kickoff(1);
  }
};

// src/yayin.js
var { min: min2, max: max2, floor, round, abs: abs2, sqrt: sqrt2 } = Math;
var hypot2 = (a, b) => sqrt2(a * a + b * b);
var weight = (e) => e.k === "gol" ? 10 : e.k === "kirmizi" ? 7 : e.how === "penalti" ? 6 : e.k === "direk" ? 3 + e.xg : e.k === "kurtaris" ? 1.6 + e.xg * 4 : e.xg ? (e.k === "blok" ? 0.3 : 1) + e.xg * 4 : 0;
var gap = (f, g) => {
  let c = hypot2(f[44] - g[44], f[46] - g[46]) * 3;
  for (let i = 0; i < 44; i += 2) c += min2(700, hypot2(f[i] - g[i], f[i + 1] - g[i + 1]));
  return c;
};
function cut({ F, events, sec, first, last, clk0, lastF, hist = [] }) {
  const f0 = F[0][0], ix = (n2) => max2(0, min2(F.length - 1, n2 - f0)), goals = events.filter((e) => e.k === "gol").length, cap = max2(goals, floor(sec / 5) || 1), H = [];
  const kind = (e) => [e.how, e.k + e.s, e.pl], w8 = (e) => weight(e) - (e.k === "gol" ? 0 : hist.slice(-4).reduce((x, h) => x + h.filter((v, i) => v === kind(e)[i]).length * 0.35, 0));
  for (const e of events.filter((e2) => weight(e2) > 1.08).sort((a, b) => w8(b) - w8(a))) {
    if (H.length >= cap) break;
    if (!H.some((h) => abs2(h.t0 - e.t0) < 110)) H.push(e);
  }
  H.sort((a, b) => a.t0 - b.t0);
  H.forEach((e) => hist.push(kind(e)));
  const out = [], spd = [], src = [], pts = [[0, clk0]], key = [];
  let prev = lastF;
  const push = (f, v, n2) => {
    out.push(f);
    spd.push(v);
    src.push(n2);
  };
  const list = (a, b) => {
    const o = [];
    let i = a;
    while (i <= b) {
      if (!F[i][2]) {
        o.push(i++);
        continue;
      }
      let j = i;
      while (j <= b && F[j][2]) j++;
      const L = j - i, k = min2(L, 9);
      for (let q = 1; q <= k; q++) o.push(i + floor(q * L / k) - 1);
      i = j;
    }
    return o;
  };
  const far = (a, b) => {
    let m = 0;
    for (let i = 0; i < 44; i += 2) if (abs2(a[i + 1]) < 900 && abs2(b[i + 1]) < 900) m = max2(m, hypot2(a[i] - b[i], a[i + 1] - b[i + 1]));
    return m / 20;
  };
  const morph = (f) => {
    if (!prev) return;
    const m = far(prev, f);
    if (m < 2.2) return;
    const A = prev, K = min2(11, Math.ceil(m / 2.4));
    for (let q = 1; q <= K; q++) {
      const t = q / (K + 1), e = t * t * (3 - 2 * t);
      push(Int16Array.from(A, (v, j) => v + (f[j] - v) * e), 40, -1);
    }
    prev = f;
  };
  const play = (J, sp) => {
    if (!J.length) return;
    for (let p = 0; p < J.length; p += sp(p)) {
      const i = floor(p), q = p - i, A = F[J[i]][1];
      if (p > 0 && far(prev, A) > 4.4) morph(A);
      prev = A;
      const C = F[J[min2(J.length - 1, i + 1)]][1];
      push(q < 0.02 ? A : Int16Array.from(A, (v, j) => abs2(C[j] - v) > 160 ? v : v + (C[j] - v) * q), round(sp(p) * 10), F[J[i]][0]);
    }
    prev = F[J.at(-1)][1];
  };
  const best = (J, lo, hi) => {
    let st = lo, c = Infinity;
    if (prev) for (let i = lo; i <= hi; i += 3) {
      const g = gap(prev, F[J[i]][1]);
      if (g < c) {
        c = g;
        st = i;
      }
    }
    return st;
  };
  const lead = (a, b, s) => {
    const need = s * 10, J = list(a, b);
    if (J.length < 8) return;
    const n2 = J.length - 1, st = best(J, max2(0, n2 - floor(need * 4.6)), max2(0, n2 - floor(need * 2.4))), K = J.slice(st);
    morph(F[K[0]][1]);
    play(K, () => max2(1.4, (K.length - 1) / need));
  };
  const free = (a, b, s) => {
    const J = list(a, b), w = floor(s * 34);
    if (J.length < 12) return;
    const st = best(J, 0, max2(0, J.length - w - 1)), K = J.slice(st, st + w);
    morph(F[K[0]][1]);
    play(K, () => 3.4);
  };
  const tight = H.length > 1 && H.length * 6.2 > sec, core = H.map((e) => {
    const g = e.k === "gol", c = e.k === "kirmizi", a = ix(e.t0 - (c ? 22 : tight ? 30 : 46)), J = list(a, ix(e.n + (g ? tight ? 20 : 34 : c ? 14 : 13))), k0 = J.findIndex((i) => F[i][0] >= e.t0), k1 = J.findIndex((i) => F[i][0] >= e.n), sp = (p) => p < k0 - 24 ? 1.7 : p < k0 ? 1.05 : p < k1 ? 0.8 : g ? 1.5 : 1.15;
    let d = 0;
    for (let p = 0; p < J.length; p += sp(p)) d++;
    return { a, J, sp, d: d / 10 };
  });
  let rest = sec - core.reduce((x, c) => x + c.d, 0), pa = 0;
  if (first) {
    const t = min2(2.8, max2(1.3, rest * 0.4));
    play(list(0, min2(F.length - 1, 400)).slice(0, floor(t * 34)), () => 3.4);
    rest -= t;
    pa = 200;
  }
  const share = max2(0.7, rest / (core.length + (last ? 0.5 : 0) || 1) - 0.8);
  core.forEach((c) => {
    if (c.a > pa) lead(pa, c.a, share);
    pts.push([out.length, F[c.J[0]][0]]);
    key.push(out.length);
    play(c.J, c.sp);
    pts.push([out.length, F[c.J.at(-1)][0]]);
    key.push(out.length);
    pa = c.J.at(-1);
  });
  if (!core.length) free(first ? 400 : 0, F.length - 1, max2(1.5, rest));
  else if (last) free(pa, F.length - 1, max2(1.2, share * 0.5));
  const n = out.length, endN = last || !core.length ? F.at(-1)[0] : pts.at(-1)[1];
  if (pts.at(-1)[0] < n) pts.push([n, endN]);
  else pts.at(-1)[1] = endN;
  for (let i = 1; i < pts.length; i++) pts[i][1] = max2(pts[i][1], pts[i - 1][1]);
  const buf = new Int16Array(n * 47);
  out.forEach((f, i) => buf.set(f, i * 47));
  const at = (x, a, b) => {
    for (let i = 1; i < pts.length; i++) if (x <= pts[i][a]) {
      const p = pts[i - 1], q = pts[i];
      return p[b] + (q[a] > p[a] ? (max2(p[a], x) - p[a]) / (q[a] - p[a]) : 0) * (q[b] - p[b]);
    }
    return b ? endN : n;
  };
  return { n, buf, spd, src, pts, key, H, endN, lastF: prev, frameOf: (N) => at(N, 1, 0), clockAt: (i) => at(i, 0, 1), show: (e) => {
    const i = src.findIndex((x) => x >= e.n);
    return i < 0 ? n - 1 : i;
  } };
}
var b64 = (buf) => {
  const u = new Uint8Array(buf.buffer);
  let s = "";
  for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192));
  return btoa(s);
};

// src/engine.js
var FORMATIONS = {
  "4-3-3": [["GK", 0, 0.04], ["LB", -0.8, 0.26], ["CB", -0.28, 0.19], ["CB", 0.28, 0.19], ["RB", 0.8, 0.26], ["DM", 0, 0.4], ["CM", -0.42, 0.52], ["CM", 0.42, 0.52], ["LW", -0.75, 0.77], ["ST", 0, 0.86], ["RW", 0.75, 0.77]],
  "4-2-3-1": [["GK", 0, 0.04], ["LB", -0.8, 0.26], ["CB", -0.28, 0.19], ["CB", 0.28, 0.19], ["RB", 0.8, 0.26], ["DM", -0.3, 0.42], ["CM", 0.3, 0.44], ["LW", -0.75, 0.68], ["AM", 0, 0.66], ["RW", 0.75, 0.68], ["ST", 0, 0.87]],
  "4-4-2": [["GK", 0, 0.04], ["LB", -0.8, 0.26], ["CB", -0.28, 0.19], ["CB", 0.28, 0.19], ["RB", 0.8, 0.26], ["LW", -0.78, 0.56], ["CM", -0.27, 0.47], ["CM", 0.27, 0.47], ["RW", 0.78, 0.56], ["ST", -0.26, 0.84], ["ST", 0.26, 0.84]],
  "4-1-4-1": [["GK", 0, 0.04], ["LB", -0.8, 0.26], ["CB", -0.28, 0.19], ["CB", 0.28, 0.19], ["RB", 0.8, 0.26], ["DM", 0, 0.38], ["LW", -0.78, 0.62], ["CM", -0.28, 0.55], ["AM", 0.28, 0.6], ["RW", 0.78, 0.62], ["ST", 0, 0.86]],
  "3-5-2": [["GK", 0, 0.04], ["CB", -0.48, 0.2], ["CB", 0, 0.17], ["CB", 0.48, 0.2], ["LB", -0.85, 0.48], ["DM", 0, 0.4], ["CM", -0.38, 0.53], ["CM", 0.38, 0.53], ["RB", 0.85, 0.48], ["ST", -0.26, 0.84], ["ST", 0.26, 0.84]],
  "3-4-3": [["GK", 0, 0.04], ["CB", -0.48, 0.2], ["CB", 0, 0.17], ["CB", 0.48, 0.2], ["LB", -0.85, 0.47], ["CM", -0.27, 0.46], ["CM", 0.27, 0.46], ["RB", 0.85, 0.47], ["LW", -0.62, 0.78], ["ST", 0, 0.87], ["RW", 0.62, 0.78]],
  "5-3-2": [["GK", 0, 0.04], ["LB", -0.86, 0.3], ["CB", -0.46, 0.19], ["CB", 0, 0.16], ["CB", 0.46, 0.19], ["RB", 0.86, 0.3], ["DM", 0, 0.42], ["CM", -0.42, 0.52], ["CM", 0.42, 0.52], ["ST", -0.26, 0.82], ["ST", 0.26, 0.82]]
};
var TACTICS = {
  mentality: { label: "Anlay\u0131\u015F", opts: ["\xC7ok savunma", "Savunma", "Dengeli", "H\xFCcum", "Tam h\xFCcum"] },
  press: { label: "Pres", opts: ["Geride bekle", "Orta blok", "\xD6nde bas"] },
  tempo: { label: "Tempo", opts: ["Sakin", "Normal", "H\u0131zl\u0131"] },
  style: { label: "Oyun tarz\u0131", opts: ["K\u0131sa pas", "Kanatlardan", "Uzun top", "Kontra atak"] }
};
var DEFAULT_TACTIC = () => ({ formation: "4-3-3", slots: FORMATIONS["4-3-3"], lineup: Array(11).fill(null), mentality: 2, press: 1, tempo: 1, style: 0 });
var NEAR = { LB: ["RB", "CB", "LW"], RB: ["LB", "CB", "RW"], CB: ["DM", "LB", "RB"], DM: ["CM", "CB"], CM: ["DM", "AM"], AM: ["CM", "LW", "RW", "ST"], LW: ["RW", "AM", "ST", "LB"], RW: ["LW", "AM", "ST", "RB"], ST: ["LW", "RW", "AM"], GK: [] };
var fit2 = (p, slot) => p.pos === slot ? 1 : p.poss.includes(slot) ? 0.985 : p.pos === "GK" || slot === "GK" ? 0.4 : NEAR[p.pos].includes(slot) ? 0.91 : 0.78;
var posAt = (x, y) => {
  const a = Math.abs(x), l = x < 0;
  if (y < 0.34) return a > 0.56 ? l ? "LB" : "RB" : "CB";
  if (y < 0.45) return a > 0.64 ? l ? "LB" : "RB" : "DM";
  if (y < 0.6) return a > 0.62 ? l ? "LW" : "RW" : "CM";
  if (y < 0.76) return a > 0.5 ? l ? "LW" : "RW" : "AM";
  return a > 0.52 ? l ? "LW" : "RW" : "ST";
};
var eff = (p, slot) => p.ovr * fit2(p, slot);
function autoLineup(squad, formation) {
  const slots = Array.isArray(formation) ? formation : FORMATIONS[formation], used = /* @__PURE__ */ new Set(), out = Array(11).fill(null), pairs = [];
  slots.forEach((s, i) => squad.forEach((id) => pairs.push([eff(P(id), s[0]) * (s[0] === "GK" ? 2 : 1), i, id])));
  pairs.sort((a, b) => b[0] - a[0]);
  for (const [, i, id] of pairs) if (out[i] === null && !used.has(id)) {
    out[i] = id;
    used.add(id);
  }
  for (let pass = 0, ch = true; ch && pass < 6; pass++) {
    ch = false;
    for (let i = 0; i < 11; i++) for (let j = i + 1; j < 11; j++) {
      if (out[i] == null || out[j] == null) continue;
      const a = P(out[i]), b = P(out[j]), si = slots[i][0], sj = slots[j][0];
      if (eff(b, si) + eff(a, sj) > eff(a, si) + eff(b, sj) + 0.01) {
        [out[i], out[j]] = [out[j], out[i]];
        ch = true;
      }
    }
    for (let i = 0; i < 11; i++) for (const id of squad) if (!out.includes(id) && (out[i] == null || eff(P(id), slots[i][0]) > eff(P(out[i]), slots[i][0]) + 0.01)) {
      out[i] = id;
      ch = true;
    }
  }
  return out;
}
function bestTactic(squad) {
  let best = null, bs = -1;
  for (const f of Object.keys(FORMATIONS)) {
    const l = autoLineup(squad, f), s = l.reduce((t, id, i) => t + (id == null ? 0 : eff(P(id), FORMATIONS[f][i][0])), 0);
    if (s > bs) {
      bs = s;
      best = { formation: f, slots: FORMATIONS[f], lineup: l };
    }
  }
  return best;
}
function fillLineup(t) {
  const l = [...t.tactic.lineup], sl = t.tactic.slots;
  for (; ; ) {
    let b = null, bs = -1;
    l.forEach((v, i) => {
      if (v == null) {
        for (const id of t.squad) if (!l.includes(id)) {
          const q = eff(P(id), sl[i][0]) * (sl[i][0] === "GK" ? 2 : 1);
          if (q > bs) {
            bs = q;
            b = [i, id];
          }
        }
      }
    });
    if (!b) break;
    l[b[0]] = b[1];
  }
  t.tactic = { ...t.tactic, lineup: l };
}
function place(t, id, slot) {
  const l = [...t.tactic.lineup], sl = t.tactic.slots, p = P(id);
  let i = Number.isInteger(slot) && slot >= 0 && slot < 11 ? slot : -1;
  if (i < 0) {
    let bs = 0.9;
    sl.forEach((s, k) => {
      if (l[k] == null) {
        const f = fit2(p, s[0]);
        if (f > bs) {
          bs = f;
          i = k;
        }
      }
    });
  }
  if (i < 0) return;
  const old = l[i];
  l[i] = id;
  if (old != null) {
    let bs = 0.9, j = -1;
    sl.forEach((s, k) => {
      if (l[k] == null) {
        const f = fit2(P(old), s[0]);
        if (f > bs) {
          bs = f;
          j = k;
        }
      }
    });
    if (j >= 0) l[j] = old;
  }
  t.tactic = { ...t.tactic, lineup: l };
}
var DK = 300;
var LEAD = 2600;
var MIN_NEED = { GK: 1, D: 4, M: 3, F: 2 };
var WANT = { GK: 1, LB: 1, CB: 3, RB: 1, DM: 1, CM: 3, AM: 1, LW: 1, RW: 1, ST: 2 };
function draftRule(team, settings, taken, auto = false) {
  const left = settings.squad - team.squad.length, have = { GK: 0, D: 0, M: 0, F: 0 };
  team.squad.forEach((id) => have[GROUP[P(id).pos]]++);
  const miss = Object.keys(MIN_NEED).filter((g) => have[g] < MIN_NEED[g]), need = miss.reduce((s, g) => s + MIN_NEED[g] - have[g], 0);
  const groups = auto && left <= need ? miss : null, max3 = Math.max(1, team.budget - Math.max(0, left - 1) * 2);
  let list = PLAYERS.filter((p) => !taken.has(p.id) && (!groups || groups.includes(GROUP[p.pos])));
  const ok = list.filter((p) => p.price <= max3);
  if (!ok.length && list.length) {
    const c = list.reduce((a, b) => b.price < a.price ? b : a);
    return { max: max3, groups, left, free: c.id, ids: /* @__PURE__ */ new Set([c.id]) };
  }
  return { max: max3, groups, left, free: null, ids: new Set(ok.map((p) => p.id)) };
}
var BOT_NAMES = [["Mahalle G\xFCc\xFC", "MGU", "#e5383b", "#ffffff", "cubuk"], ["\xC7ay\u0131rspor", "\xC7AY", "#2d9d4f", "#ffd23f", "yatay"], ["Demiryolu SK", "DEM", "#1d4ed8", "#ffffff", "capraz"], ["Vapur \u0130dman", "VAP", "#ff8c1a", "#1b1b3a", "yarim"], ["Simit\xE7iler", "S\u0130M", "#8d4a1f", "#ffe0a3", "duz"], ["Bo\u011Faz Y\u0131ld\u0131z\u0131", "BO\u011E", "#0fb5ae", "#ffffff", "kol"], ["Karada\u011F United", "KAR", "#3a3a3a", "#ff4d6d", "cubuk"], ["Liman FK", "L\u0130M", "#6d28d9", "#c4f000", "yarim"], ["Gazozcular", "GAZ", "#ff4fa0", "#ffffff", "yatay"]];
var clean = (s, n) => String(s ?? "").replace(/[<>&"'`]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
var HEX = /^#[0-9a-f]{6}$/i;
var pick = (v, l) => l.includes(v) ? v : l[0];
var PATTERNS = ["duz", "cubuk", "yatay", "capraz", "yarim", "kol"];
var SHAPES = ["kalkan", "daire", "baklava", "flama"];
var ICONS = ["yildiz", "top", "kartal", "aslan", "simsek", "tac", "capa", "dag"];
function cleanProfile(p = {}) {
  const c = (v, d) => HEX.test(v) ? v : d;
  return { name: clean(p.name, 20) || "\u0130simsiz FK", short: clean(p.short, 3).toLocaleUpperCase("tr") || "FK", manager: clean(p.manager, 16) || "Hoca", c1: c(p.c1, "#e5383b"), c2: c(p.c2, "#ffffff"), c3: c(p.c3, "#ffffff"), pattern: pick(p.pattern, PATTERNS), shape: pick(p.shape, SHAPES), icon: pick(p.icon, ICONS) };
}
var clampI = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : d;
var Room = class {
  constructor(code, send, rand = Math.random) {
    this.code = code;
    this.send = send;
    this.r = rand;
    this.ids = 0;
    this.dirty = true;
    this.phase = "lobby";
    this.host = null;
    this.teams = [];
    this.draft = null;
    this.season = null;
    this.live = null;
    this.settings = { budget: 500, squad: 16, legs: 2, timer: 45, speed: 1 };
  }
  // ---- katılım
  join(profile, key) {
    let t = key && this.teams.find((t2) => t2.key === key);
    if (t) {
      t.on = true;
      this.dirty = true;
      return t;
    }
    if (this.phase !== "lobby") return { error: "Bu odada lig ba\u015Flam\u0131\u015F. Yeni tak\u0131m al\u0131nm\u0131yor." };
    if (this.teams.length >= 10) return { error: "Oda dolu (en fazla 10 tak\u0131m)." };
    t = this.mk(cleanProfile(profile), key);
    this.host ??= t.id;
    this.dirty = true;
    return t;
  }
  mk(p, key, bot = false) {
    const t = { id: ++this.ids, key, bot, on: true, p, budget: 0, squad: [], tactic: DEFAULT_TACTIC(), ready: false };
    this.teams.push(t);
    return t;
  }
  leave(id, hard) {
    const t = this.T(id);
    if (!t) return;
    if (this.phase === "lobby" && hard) this.teams = this.teams.filter((x) => x !== t);
    else t.on = false;
    if (this.host === id) this.host = (this.teams.find((x) => !x.bot && x.on) || { id: this.host }).id;
    this.dirty = true;
  }
  T(id) {
    return this.teams.find((t) => t.id === id);
  }
  get taken() {
    const s = /* @__PURE__ */ new Set();
    this.teams.forEach((t) => t.squad.forEach((i) => s.add(i)));
    return s;
  }
  // ---- oyuncu komutları
  act(id, m, now) {
    const t = this.T(id);
    if (!t || !m || typeof m !== "object") return;
    const host = id === this.host;
    switch (m.a) {
      case "profile":
        if (this.phase === "draft" || this.live) return;
        t.p = cleanProfile(m.p);
        break;
      case "settings":
        if (!host || this.phase !== "lobby") return;
        {
          const s = m.s || {}, o = this.settings;
          this.settings = { budget: clampI(s.budget, 100, 1500, o.budget), squad: clampI(s.squad, 11, 20, o.squad), legs: [1, 2, 4].includes(+s.legs) ? +s.legs : o.legs, timer: [20, 45, 90].includes(+s.timer) ? +s.timer : o.timer, speed: clampI(s.speed, 0, 2, o.speed) };
        }
        break;
      case "bot":
        if (!host || this.phase !== "lobby" || this.teams.length >= 10) return;
        {
          const free = BOT_NAMES.filter((b2) => !this.teams.some((t2) => t2.p.name === b2[0])), b = free[Math.floor(this.r() * free.length)];
          if (!b) return;
          const i = BOT_NAMES.indexOf(b);
          this.mk(cleanProfile({ name: b[0], short: b[1], c1: b[2], c2: b[3], c3: b[3], pattern: b[4], manager: "Bot", shape: SHAPES[i % 4], icon: ICONS[i % 8] }), null, true).ready = true;
        }
        break;
      case "kick":
        if (!host || this.phase !== "lobby" || m.id === id) return;
        {
          const k = this.T(m.id);
          if (k) {
            this.teams = this.teams.filter((x) => x !== k);
            this.send(k.id, { t: "kicked" });
          }
        }
        break;
      case "start":
        if (!host || this.phase !== "lobby" || this.teams.length < 2) return;
        this.startDraft(now);
        break;
      case "pick":
        if (this.phase !== "draft" || this.draft.order[this.draft.turn] !== id) return;
        if (!this.pick(t, +m.id, now, m.slot)) return this.send(id, { t: "toast", x: "Bu oyuncuyu \u015Fu an alamazs\u0131n." });
        break;
      case "tactic":
        this.setTactic(t, m.x || {});
        break;
      case "ready":
        if (this.phase !== "season" || this.live) return;
        t.ready = !!m.v;
        break;
      case "watch":
        t.watch = clampI(m.i, 0, 9, 0);
        {
          const w = this.live?.[t.watch];
          for (const c of [w?.old, w?.clip]) if (c) this.send(id, { t: "clip", i: t.watch, c });
        }
        return;
      case "say":
        if (now - (t.said || 0) < 1200) return;
        t.said = now;
        return this.send(null, { t: "say", id, i: clampI(m.i, 0, 7, 0) });
      case "again":
        if (!host || this.phase !== "done") return;
        this.phase = "lobby";
        this.season = this.draft = null;
        this.teams.forEach((t2) => {
          t2.squad = [];
          t2.ready = t2.bot;
          t2.tactic = DEFAULT_TACTIC();
        });
        this.teams = this.teams.filter((t2) => t2.bot || t2.on);
        break;
      default:
        return;
    }
    this.dirty = true;
  }
  setTactic(t, x) {
    if (this.phase !== "season" && this.phase !== "draft") return;
    const c = { ...t.tactic }, m = this.live?.find((m2) => (m2.h === t.id || m2.a === t.id) && m2.st !== "ft"), no = (x2) => this.send(t.id, { t: "toast", x: x2 });
    if (FORMATIONS[x.formation]) {
      c.formation = x.formation;
      c.slots = FORMATIONS[x.formation];
    }
    if (Array.isArray(x.xy) && x.xy.length === 11) {
      c.slots = x.xy.map((q, i) => {
        if (!i) return ["GK", 0, 0.04];
        const X = Math.max(-0.95, Math.min(0.95, +q?.[0] || 0)), Y = Math.max(0.13, Math.min(0.92, +q?.[1] || 0.5));
        return [posAt(X, Y), +X.toFixed(3), +Y.toFixed(3)];
      });
      c.formation = Object.keys(FORMATIONS).find((f) => FORMATIONS[f].every((s, i) => s[1] === c.slots[i][1] && s[2] === c.slots[i][2])) || "\xD6zel";
    }
    for (const k of Object.keys(TACTICS)) if (x[k] !== void 0) c[k] = clampI(x[k], 0, TACTICS[k].opts.length - 1, c[k]);
    if (Array.isArray(x.lineup) && x.lineup.length === 11) {
      const L = x.lineup.map((i) => i == null ? null : +i), F = L.filter((i) => i != null);
      if (new Set(F).size === F.length && F.every((i) => t.squad.includes(i)) && (!m || F.length === 11)) {
        if (m) {
          const s = m.h === t.id ? 0 : 1, inn = L.filter((i) => !c.lineup.includes(i)), out = c.lineup.filter((i) => !L.includes(i));
          if (m.subs[s] + inn.length > 5) return no("En fazla 5 de\u011Fi\u015Fiklik hakk\u0131n var.");
          if (inn.some((i) => m.off.includes(i))) return no("Oyundan \xE7\u0131kan oyuncu geri giremez.");
          if (out.some((i) => m.red.includes(i))) return no("K\u0131rm\u0131z\u0131 kart g\xF6ren oyuncunun yerine oyuncu giremez.");
          if (inn.length) {
            m.subs[s] += inn.length;
            m.off.push(...out);
            m.events.push({ k: "sub", min: m.lab, s, inn, out });
          }
        }
        c.lineup = L;
      }
    }
    t.tactic = c;
    if (m) m.sim.setTactic(m.h === t.id ? 0 : 1, c);
  }
  // ---- draft
  startDraft(now) {
    this.phase = "draft";
    const ids = this.teams.map((t) => t.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(this.r() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    this.teams.forEach((t) => {
      t.squad = [];
      t.budget = this.settings.budget;
    });
    this.draft = { base: ids, round: 0, turn: 0, order: ids, log: [], until: 0 };
    this.nextTurn(now, 4e3);
  }
  nextTurn(now, gap2 = 1800) {
    const d = this.draft, t = this.T(d.order[d.turn]);
    d.from = now + gap2;
    d.until = d.from + this.settings.timer * 1e3;
    d.auto = t.bot || !t.on ? d.from + 700 + this.r() * 1600 : d.until;
  }
  pick(t, id, now, slot) {
    const rule = draftRule(t, this.settings, this.taken);
    if (!rule.ids.has(id)) return false;
    const p = P(id), price = rule.free === id ? Math.min(p.price, t.budget) : p.price, d = this.draft;
    t.squad.push(id);
    t.budget -= price;
    place(t, id, slot);
    d.log.push({ id, team: t.id, price, round: d.round });
    if (++d.turn >= d.order.length) {
      d.turn = 0;
      d.round++;
      const n = d.base.length, k = d.round % n;
      d.order = [...d.base.slice(k), ...d.base.slice(0, k)];
    }
    if (d.round >= this.settings.squad) this.startSeason(now);
    else this.nextTurn(now);
    this.dirty = true;
    return true;
  }
  autoPick(t) {
    const rule = draftRule(t, this.settings, this.taken, true), have = {};
    t.squad.forEach((i) => have[P(i).pos] = (have[P(i).pos] || 0) + 1);
    const share = t.budget / rule.left;
    let best = null, bs = -1e9;
    for (const id of rule.ids) {
      const p = P(id), miss = (WANT[p.pos] || 0) - (have[p.pos] || 0), over = p.price - share * 2.6;
      const s = p.ovr + (miss > 0 ? 9 : miss === 0 ? -4 : -14) - (over > 0 ? over * 0.5 : 0) - (p.pos === "GK" && rule.left > 9 ? 7 : 0) + this.r() * 7;
      if (s > bs) {
        bs = s;
        best = id;
      }
    }
    return best;
  }
  // ---- lig
  startSeason(now) {
    this.phase = "season";
    this.teams.forEach((t) => {
      t.ready = t.bot;
      if (!t.bot) fillLineup(t);
      else {
        t.tactic = { ...DEFAULT_TACTIC(), ...bestTactic(t.squad) };
        t.tactic.mentality = 1 + Math.floor(this.r() * 3);
        t.tactic.press = Math.floor(this.r() * 3);
        t.tactic.style = Math.floor(this.r() * 4);
      }
    });
    const ids = this.teams.map((t) => t.id);
    if (ids.length % 2) ids.push(0);
    const n = ids.length, base = [];
    for (let r = 0; r < n - 1; r++) {
      const w = [];
      for (let i = 0; i < n / 2; i++) {
        const a = ids[i], b = ids[n - 1 - i];
        if (a && b) w.push(r % 2 ? [b, a] : [a, b]);
      }
      base.push(w);
      ids.splice(1, 0, ids.pop());
    }
    const weeks = [];
    for (let l = 0; l < this.settings.legs; l++) for (const w of base) weeks.push(w.map(([h, a]) => l % 2 ? { h: a, a: h } : { h, a }));
    this.season = { week: 0, weeks, stats: {} };
    this.dirty = true;
  }
  table() {
    const T = Object.fromEntries(this.teams.map((t) => [t.id, { id: t.id, o: 0, g: 0, b: 0, m: 0, af: 0, ag: 0, p: 0, form: [] }]));
    for (const w of this.season.weeks) for (const f of w) if (f.sc) {
      const [x, y] = f.sc, H = T[f.h], A = T[f.a];
      H.o++;
      A.o++;
      H.af += x;
      H.ag += y;
      A.af += y;
      A.ag += x;
      if (x > y) {
        H.g++;
        A.m++;
        H.p += 3;
        H.form.push("G");
        A.form.push("M");
      } else if (x < y) {
        A.g++;
        H.m++;
        A.p += 3;
        A.form.push("G");
        H.form.push("M");
      } else {
        H.b++;
        A.b++;
        H.p++;
        A.p++;
        H.form.push("B");
        A.form.push("B");
      }
    }
    return Object.values(T).sort((a, b) => b.p - a.p || b.af - b.ag - (a.af - a.ag) || b.af - a.af || a.id - b.id);
  }
  startWeek(now) {
    this.teams.forEach(fillLineup);
    const Tn = (f) => [this.T(f.h).tactic, this.T(f.a).tactic], at = now + 2600;
    this.live = this.season.weeks[this.season.week].map((f, i) => {
      const m = { i, h: f.h, a: f.a, min: 0, lab: "0", sc: [0, 0], ss: [0, 0], st: "play", events: [], subs: [0, 0], off: [], red: [], en: {}, stat: null, sim: new Sim(Tn(f), this.r), q: [], seen: 0, wi: 0, we: [], carry: [], end: at, plan: at };
      m.sim.cap = 9e3;
      m.hv = ["", "", "", "yagmur", "aksam"][Math.floor(this.r() * 5)];
      if (m.hv === "yagmur") m.sim.rain();
      this.win(m);
      return m;
    });
    this.teams.forEach((t) => {
      const k = this.live.findIndex((m) => m.h === t.id || m.a === t.id);
      t.watch = Math.max(0, k);
    });
    this.live.forEach((m) => this.snap(m));
    this.endAt = 0;
    this.dirty = true;
  }
  // ---- maç akışı: her yarı 5 pencere. Pencere önce tam simüle edilir, sonra yayına çevrilir (yayin.js)
  get len() {
    return [146, 82, 54][this.settings.speed];
  }
  hs(m) {
    return m.sim.h2 || 0;
  }
  win(m) {
    const last = m.wi % 5 === 4, two = m.wi > 4;
    if (last) m.add = Math.min(two ? 5 : 3, (two ? 2 : 1) + Math.floor((m.ss[0] + m.ss[1] + m.subs[0] + m.subs[1]) / 3 + this.r() * 1.4));
    m.w = { b: this.hs(m) + (m.wi % 5 + 1) * 9 * DK + (last ? m.add * DK : 0), last };
    m.busy = true;
  }
  half(m, n) {
    const h = this.hs(m), two = h && n >= h;
    return [two ? 45 : 0, Math.floor((n - (two ? h : 0)) / DK)];
  }
  minOf(m, n) {
    const [o, k] = this.half(m, n);
    return o + Math.min(45, k + 1);
  }
  label(m, n) {
    const [o, k] = this.half(m, n);
    return k < 45 ? String(o + k + 1) : `${o + 45}+${k - 44}`;
  }
  snap(m) {
    m.stat = this.stats(m);
  }
  tired(m) {
    m.sim.P.forEach((q) => m.en[q.id] = Math.round(q.en * 100));
  }
  stats(m) {
    this.tired(m);
    const p = m.sim.st, tot = p.pos[0] + p.pos[1];
    return { poss: tot ? Math.round(100 * p.pos[0] / tot) : 50, shots: [...p.shots], on: [...p.on], xg: p.xg.map((x) => +x.toFixed(2)), pass: [0, 1].map((k) => p.pass[k] ? Math.round(100 * p.ok[k] / p.pass[k]) : 0), cor: [...p.cor], foul: [...p.foul] };
  }
  apply(m, e) {
    const x = { k: e.k, min: e.lab, s: e.s, sh: e.sh, as: e.as, how: e.how, gk: e.gk, v: e.v, inn: e.inn, out: e.out };
    if (e.k === "gol") {
      m.sc[e.s]++;
      x.sc = [...m.sc];
      const z = (i) => this.season.stats[i] ??= { g: 0, a: 0 };
      z(e.sh).g++;
      if (e.as != null) z(e.as).a++;
    }
    if (e.k === "kirmizi") m.red.push(e.sh);
    m.events.push(x);
  }
  run(m, now) {
    while (m.q.length && now >= m.q[0].at) {
      m.q.shift().f();
      m.ch = true;
    }
    if (m.done) return;
    const s = m.sim;
    if (!m.busy) {
      if (m.wi === 5 && !s.h2) {
        s.secondHalf();
        s.frames = [];
        m.lastF = null;
        m.clkN = s.h2;
      }
      this.win(m);
    }
    const left = Math.max(1, (m.end - LEAD - now) / 150), need = Math.max(60, Math.ceil((m.w.b - s.n) / left)), t0 = performance.now();
    for (let i = 0; i < need + 400; i++) {
      s.step();
      while (m.seen < s.ev.length) {
        const e = s.ev[m.seen++];
        if (e.k === "ofsayt" || e.k === "pen") continue;
        if (e.k === "gol") m.ss[e.s]++;
        m.we.push(e);
      }
      if (s.n % 60 === 0) {
        const min3 = this.minOf(m, s.n);
        if (min3 !== m.lm) {
          m.lm = min3;
          this.bench(m, min3);
          this.react(m, min3);
        }
        if (i > 60 && performance.now() - t0 > 60) return;
      }
      if (s.n >= m.w.b && !s.shot && !s.goal) {
        m.busy = false;
        return this.build(m, now);
      }
      if (i >= need) return;
    }
  }
  build(m, now) {
    const s = m.sim, w = m.w, base = this.len / 10, at = Math.max(now + 150, m.end);
    m.plan += (base + (w.last ? m.add * 0.9 : 0)) * 1e3;
    const sec = Math.min(base * 1.4, Math.max(base * 0.6, (m.plan - at) / 1e3)), c = cut({ F: s.frames, events: m.we, sec, first: m.wi % 5 === 0, last: w.last, clk0: m.clkN ?? this.hs(m), lastF: m.lastF, hist: m.hist ??= [] });
    const acts = [], by = /* @__PURE__ */ new Map();
    s.acts.forEach((a) => by.has(a[0]) ? by.get(a[0]).push(a) : by.set(a[0], [a]));
    let pv = -9;
    c.src.forEach((x, i) => {
      if (x < 0) {
        pv = -9;
        return;
      }
      if (x !== pv) for (let k = pv > 0 && x > pv && x - pv < 9 ? pv + 1 : x; k <= x; k++) (by.get(k) || []).forEach((a) => acts.push([i, a[1], a[2], a[3] ?? -1]));
      pv = x;
    });
    const h = this.hs(m), sc = (N) => +((h ? 2700 : 0) + (N - h) * 60 / DK).toFixed(1);
    m.id = (m.id || 0) + 1;
    m.old = m.clip;
    m.clip = { id: m.id, at, n: c.n, ids: s.P.map((p) => p.id), f: b64(c.buf), w: c.spd, acts, pts: c.pts.map((p) => [p[0], sc(p[1])]), key: c.key, h2: h ? 1 : 0, goal: c.H.filter((e) => e.k === "gol").map((e) => ({ n: c.show(e), p: e.pi })) };
    const E = [...m.carry, ...m.we.filter((e) => e.xg == null || weight(e) > 1.2)], Q = [];
    m.carry = [];
    m.we = [];
    for (const e of E) {
      e.lab ??= this.label(m, e.n);
      if (e.n > c.endN) {
        m.carry.push(e);
        continue;
      }
      Q.push({ at: at + (c.H.includes(e) ? c.show(e) * 100 + 60 : c.frameOf(e.n) * 100), f: () => this.apply(m, e) });
    }
    for (let i = 0; i < c.n; i += 8) {
      const N = c.clockAt(i), k = this.minOf(m, N), l = this.label(m, N);
      Q.push({ at: at + i * 100, f: () => {
        m.min = k;
        m.lab = l;
      } });
    }
    const st = this.stats(m);
    m.end = at + c.n * 100;
    Q.push({ at: m.end - 600, f: () => {
      m.stat = st;
    } });
    m.clkN = c.endN;
    m.lastF = c.lastF;
    if (w.last) {
      const ht = m.wi === 4, l = this.label(m, c.endN);
      Q.push({ at: m.end - 40, f: () => {
        m.min = ht ? 45 : 90;
        m.st = ht ? "ht" : "ft";
        m.events.push({ k: ht ? "dv" : "ms", min: l });
      } });
      if (ht) {
        m.end += 2600;
        m.plan = m.end;
        Q.push({ at: m.end - 20, f: () => {
          m.st = "play";
          m.events.push({ k: "2y", min: "45" });
        } });
      } else {
        m.done = true;
        m.doneAt = m.end + 3e3;
      }
    }
    m.q.push(...Q);
    m.q.sort((a, b) => a.at - b.at);
    m.wi++;
    s.frames.splice(0, s.frames.length - 1);
    s.acts = [];
    m.ch = true;
    for (const t of this.teams) if (!t.bot && t.on && t.watch === m.i) this.send(t.id, { t: "clip", i: m.i, c: m.clip });
  }
  react(m, min3) {
    [this.T(m.h), this.T(m.a)].forEach((t, k) => {
      if (!t.bot || min3 < 60 || min3 % 5) return;
      const df = m.ss[k] - m.ss[1 - k], w = df < 0 ? min3 >= 75 || df < -1 ? 4 : 3 : df > 0 && min3 >= 72 ? 1 : 2;
      if (w === t.tactic.mentality) return;
      t.tactic = { ...t.tactic, mentality: w, press: df < 0 ? 2 : df > 0 ? 0 : t.tactic.press };
      m.sim.setTactic(k, t.tactic);
      m.we.push({ k: "tak", n: m.sim.n, t0: m.sim.n, s: k, v: w });
    });
  }
  bench(m, min3) {
    [this.T(m.h), this.T(m.a)].forEach((t, k) => {
      if ((t.bot || !t.on) && min3 >= 58 && min3 % 8 === 0 && m.subs[k] < 5) this.botSub(t, m, k);
    });
  }
  botSub(t, m, k) {
    const x = t.tactic;
    let best = null, bs = 1.2;
    this.tired(m);
    x.lineup.forEach((id, i2) => {
      if (!i2 || id == null || m.red.includes(id)) return;
      const cur = eff(P(id), x.slots[i2][0]) * (0.78 + 0.22 * m.en[id] / 100);
      for (const b of t.squad) if (!x.lineup.includes(b) && !m.off.includes(b)) {
        const g = eff(P(b), x.slots[i2][0]) - cur;
        if (g > bs) {
          bs = g;
          best = [i2, id, b];
        }
      }
    });
    if (!best) return;
    const [i, out, inn] = best;
    t.tactic = { ...x, lineup: x.lineup.map((v, j) => j === i ? inn : v) };
    m.sim.setTactic(k, t.tactic);
    m.subs[k]++;
    m.off.push(out);
    m.we.push({ k: "sub", n: m.sim.n, t0: m.sim.n, s: k, inn: [inn], out: [out] });
  }
  endWeek() {
    const w = this.season.weeks[this.season.week];
    this.live.forEach((m, i) => {
      w[i].sc = m.sc;
      w[i].goals = m.events.filter((e) => e.k === "gol").map((e) => ({ min: e.min, s: e.s, sh: e.sh }));
    });
    this.live = null;
    this.season.week++;
    this.teams.forEach((t) => {
      t.ready = t.bot;
      const l = t.tactic.lineup;
      if (t.bot) t.tactic = { ...t.tactic, lineup: autoLineup(t.squad, t.tactic.slots) };
    });
    if (this.season.week >= this.season.weeks.length) this.phase = "done";
    this.dirty = true;
  }
  // ---- saat: ~5 kez/sn çağrılır
  tick(now) {
    if (this.phase === "draft") {
      const d = this.draft, t = this.T(d.order[d.turn]);
      if (!t.on && !t.bot && d.auto === d.until && now > d.from + 6e3) d.auto = now;
      if (now >= d.auto || now >= d.until) this.pick(t, this.autoPick(t), now);
    } else if (this.phase === "season") {
      if (!this.live) {
        const hum = this.teams.filter((t) => !t.bot && t.on);
        if (hum.length && hum.every((t) => t.ready)) this.startWeek(now);
      } else {
        let ch = false;
        for (const m of [...this.live].sort((a, b) => (a.busy ? 0 : 1) - (b.busy ? 0 : 1) || a.end - b.end)) {
          if (m.st !== "ft") this.run(m, now);
          if (m.ch) {
            m.ch = false;
            ch = true;
          }
        }
        if (this.live.every((m) => m.st === "ft" && now >= m.doneAt)) {
          if (!this.endAt) this.endAt = now + 2500;
          else if (now >= this.endAt) this.endWeek();
        }
        if (ch && !this.dirty) this.send(null, { t: "live", live: this.liveView() });
      }
    }
    if (this.dirty) {
      this.dirty = false;
      this.send(null, { t: "state", s: this.view(now) });
    }
  }
  liveView() {
    return this.live && this.live.map(({ i, h, a, min: min3, sc, st, events, subs, off, red, en, stat, lab, hv }) => ({ i, h, a, min: min3, sc, st, events, subs, off, red, en, stat, lab, hv }));
  }
  view(now) {
    return {
      code: this.code,
      phase: this.phase,
      host: this.host,
      settings: this.settings,
      now,
      teams: this.teams.map(({ key, said, watch, ...t }) => t),
      draft: this.phase === "draft" ? this.draft : null,
      season: this.season,
      table: this.season ? this.table() : null,
      live: this.liveView()
    };
  }
};

// src/server.js
var PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
var PORT = process.env.PORT || 3e3;
var MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
var srv = http.createServer((q, r) => {
  const u = q.url.split("?")[0];
  if (u === "/saglik") return r.end("ok");
  const f = u === "/" ? "index.html" : path.basename(u);
  fs.readFile(path.join(PUB, f), (e, b) => {
    if (e) {
      r.writeHead(404);
      return r.end("Bulunamad\u0131");
    }
    if (f === "index.html") b = b.toString().replace('data-online="0"', 'data-online="1"');
    r.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream", "cache-control": "no-cache" });
    r.end(b);
  });
});
var rooms = /* @__PURE__ */ new Map();
var ABC = "ABCDEFGHJKLMNPRSTUVYZ23456789";
var newCode = () => {
  let c;
  do
    c = Array.from(randomBytes(5), (b) => ABC[b % ABC.length]).join("");
  while (rooms.has(c));
  return c;
};
var wss = new import_websocket_server.default({ server: srv, path: "/ws", maxPayload: 8192 });
var tx = (ws, m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
wss.on("connection", (ws) => {
  let R = null, me = null, n = 0, t0 = Date.now();
  ws.alive = true;
  ws.on("pong", () => ws.alive = true);
  ws.on("error", () => {
  });
  const out = (hard) => {
    if (!R) return;
    if (R.socks.get(me) === ws) {
      R.socks.delete(me);
      R.room.leave(me, hard);
    }
    R = null;
  };
  ws.on("message", (raw) => {
    if (Date.now() - t0 > 1e3) {
      t0 = Date.now();
      n = 0;
    }
    if (++n > 40) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (!m || typeof m !== "object") return;
    if (m.a === "create" || m.a === "join") {
      out(true);
      const key = String(m.key || "").slice(0, 40);
      if (key.length < 8) return;
      let code = String(m.code || "").toUpperCase().slice(0, 5);
      if (m.a === "create") {
        if (rooms.size > 500) return tx(ws, { t: "err", x: "Sunucu \u015Fu an dolu. Biraz sonra tekrar dene." });
        code = newCode();
        const socks = /* @__PURE__ */ new Map();
        rooms.set(code, { socks, seen: Date.now(), room: new Room(code, (id, msg) => id == null ? socks.forEach((s) => tx(s, msg)) : socks.has(id) && tx(socks.get(id), msg)) });
      }
      const r = rooms.get(code);
      if (!r) return tx(ws, { t: "err", x: "Bu kodla a\xE7\u0131k bir oda yok. Kodu kontrol et." });
      const t = r.room.join(m.p, key);
      if (t.error) return tx(ws, { t: "err", x: t.error });
      R = r;
      me = t.id;
      const old = r.socks.get(me);
      r.socks.set(me, ws);
      if (old && old !== ws) {
        tx(old, { t: "err", x: "Bu tak\u0131m ba\u015Fka bir sekmede a\xE7\u0131ld\u0131." });
        old.close();
      }
      return tx(ws, { t: "joined", code, me });
    }
    if (m.a === "leave") return out(true);
    if (R) try {
      R.room.act(me, m, Date.now());
    } catch (e) {
      console.error(e);
    }
  });
  ws.on("close", () => out(R?.room.phase === "lobby" && false));
});
setInterval(() => {
  const now = Date.now();
  for (const [c, r] of rooms) {
    if (r.socks.size) r.seen = now;
    else if (now - r.seen > 3 * 36e5) {
      rooms.delete(c);
      continue;
    }
    if (r.socks.size) try {
      r.room.tick(now);
    } catch (e) {
      console.error(e);
    }
  }
}, 150);
setInterval(() => wss.clients.forEach((w) => {
  if (!w.alive) return w.terminate();
  w.alive = false;
  w.ping();
}), 2e4);
srv.listen(PORT, () => {
  console.log(`
  Draft Ligi haz\u0131r!
  Bu bilgisayarda:   http://localhost:${PORT}`);
  for (const l of Object.values(networkInterfaces()).flat()) if (l.family === "IPv4" && !l.internal) console.log(`  Ayn\u0131 Wi-Fi'dakiler: http://${l.address}:${PORT}`);
  console.log("");
});
